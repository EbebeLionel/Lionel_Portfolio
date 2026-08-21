import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";
import { getDb } from "@/lib/db";
import { site } from "@/content/site";

export const runtime = "nodejs";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  email: z.string().trim().email("That email doesn't look right").max(200),
  subject: z.string().trim().min(2, "Add a subject").max(160),
  message: z.string().trim().min(20, "Tell me a bit more").max(5000),
  // Honeypot: real people never see this field, so anything in it is a bot.
  // Accepted by the schema on purpose — it's handled below without telling the
  // sender anything went wrong.
  company: z.string().max(200).optional(),
});

/** Strips characters that could be used to inject extra email headers. */
function sanitizeHeaderValue(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  const limit = rateLimit(ip);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages from this address. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form.",
        fields: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, company } = parsed.data;

  // Honeypot tripped — accept silently so the bot doesn't learn anything.
  if (company) return NextResponse.json({ ok: true });

  // Persist first: if this succeeds, the message is safe even if email
  // delivery below fails or isn't configured.
  const db = getDb();
  let stored = false;
  if (db) {
    try {
      await db`
        insert into contact_submissions (name, email, subject, message, ip)
        values (${name}, ${email}, ${subject}, ${message}, ${ip})
      `;
      stored = true;
    } catch (err) {
      console.error("[contact] failed to store submission", err);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    if (stored) return NextResponse.json({ ok: true });
    console.warn(
      "[contact] RESEND_API_KEY / CONTACT_FROM_EMAIL not set — message not delivered.",
    );
    return NextResponse.json(
      {
        error:
          "The contact form isn't connected yet. Please email me directly and I'll reply the same way.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sanitizeHeaderValue(from),
      to: [sanitizeHeaderValue(to)],
      replyTo: sanitizeHeaderValue(email),
      subject: sanitizeHeaderValue(`[portfolio] ${subject}`),
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6">
          <p><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr />
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend error", error);
      if (stored) return NextResponse.json({ ok: true });
      return NextResponse.json(
        { error: "Couldn't send that. Please email me directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unexpected error", err);
    if (stored) return NextResponse.json({ ok: true });
    return NextResponse.json(
      { error: "Something went wrong. Please email me directly." },
      { status: 500 },
    );
  }
}
