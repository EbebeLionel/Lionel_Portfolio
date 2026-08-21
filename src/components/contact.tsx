"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  Signal,
} from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-fg placeholder:text-subtle transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setError(body.error ?? "Couldn't send that message.");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Network error. Please email me directly.");
    }
  }

  return (
    <Section id="contact" tone="soft">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk about the work."
        lead="Recruiting, a project, or a question about something above — I read everything and reply within a day."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <ul className="space-y-3">
            {[
              {
                Icon: Mail,
                label: "Email",
                value: site.email,
                href: `mailto:${site.email}`,
              },
              {
                Icon: GithubIcon,
                label: "GitHub",
                value: `github.com/${site.githubUser}`,
                href: site.github,
              },
              {
                Icon: LinkedinIcon,
                label: "LinkedIn",
                value: "in/lionelebebe",
                href: site.linkedin,
              },
              { Icon: MapPin, label: "Based in", value: site.location },
              {
                Icon: Signal,
                label: "Status",
                value: site.availability,
              },
            ].map(({ Icon, label, value, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="group flex items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4 transition hover:border-accent"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span className="min-w-0">
                      <span className="mono-label block text-subtle">
                        {label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-fg">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 shrink-0 text-subtle transition group-hover:text-accent"
                      aria-hidden
                    />
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4">
                    <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span className="min-w-0">
                      <span className="mono-label block text-subtle">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm text-fg">{value}</span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mono-label mb-2 block text-subtle"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  className={field}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mono-label mb-2 block text-subtle"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={field}
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="subject"
                className="mono-label mb-2 block text-subtle"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="SWE internship — Summer 2027"
                className={field}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="message"
                className="mono-label mb-2 block text-subtle"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                minLength={20}
                placeholder="A little about the role or the project…"
                className={`${field} resize-y`}
              />
            </div>

            {/* honeypot — hidden from humans and assistive tech */}
            <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="h-4 w-4" aria-hidden />
                )}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              <a
                href={`mailto:${site.email}`}
                className="text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
              >
                or email me directly
              </a>
            </div>

            <p aria-live="polite" className="mt-4 text-sm">
              {status === "sent" && (
                <span className="inline-flex items-center gap-2 text-accent">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  Sent — thanks. I&apos;ll get back to you shortly.
                </span>
              )}
              {status === "error" && error && (
                <span className="text-accent">{error}</span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
