# lionelebebe.com — portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion.
Dark-mode-first with a light toggle, warm terracotta + gold accent.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Before you publish — do these four things

1. **Résumé.** `public/Lionel-Ebebe-Resume.pdf` is a placeholder. Replace it
   with the real file (keep the filename, or update `resume` in
   `src/content/site.ts`).
2. **Domain.** Set `url` in `src/content/site.ts` to your real domain. It feeds
   canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt`.
3. **Contact form env vars.** Copy `.env.example` to `.env.local`, then add the
   same values in Vercel. Without them the form returns a clear "email me
   directly" message instead of silently failing.
4. **Fill the gaps.** See `TODO.md` for the details I couldn't confirm.

## Where the content lives

Everything readable on the page comes from **`src/content/site.ts`** — bio,
skills, projects, experience, education, certifications, links. Edit that one
file to update the site; no component changes needed.

## Where the theme lives

**`src/app/globals.css`** holds the whole palette as CSS custom properties:
`:root` is light, `.dark` is dark, and `@theme inline` maps them to Tailwind
utility names (`bg-surface`, `text-muted`, `border-line`, `text-accent`, …).

To restyle the site, change those hex values. Nothing else needs to move. Every
foreground/background pair currently clears WCAG AA (4.5:1) in both themes — if
you swap colors, re-check contrast.

Fonts are self-hosted in `src/fonts/` (Inter, Space Grotesk, JetBrains Mono)
and loaded via `next/font/local`, so there is no Google Fonts request at build
time or runtime.

## Contact form

`POST /api/contact` → Zod validation → stored in Postgres (if `DATABASE_URL`
is set) → Resend (if configured).

- Server-side validation and sanitization (header-injection safe, HTML-escaped).
- Honeypot field (`company`) — filled means bot, silently accepted.
- Fixed-window rate limit, 5 requests per IP per 10 minutes
  (`src/lib/rate-limit.ts`; swap the Map for Upstash Redis if you outgrow it).
- Secrets only ever read from `process.env` on the server.
- Submissions are persisted before email is attempted, so a message survives
  even if Resend is down or unconfigured. Storage uses Neon (serverless
  Postgres) via `src/lib/db.ts` — run `sql/schema.sql` once to create the
  table, then read submissions with the Neon console's SQL editor:
  `select * from contact_submissions order by created_at desc;`

## Deploy to Vercel

```bash
git remote add origin git@github.com:EbebeLionel/portfolio.git
git push -u origin main
```

Then import the repo at vercel.com, add the environment variables from
`.env.example`, and deploy. Auto-deploys on every push to `main` after that.

## Possible next steps

The original brief included full-stack extras that aren't built yet, in rough
order of recruiter value:

- **GitHub API integration** — live stars / last-commit date on project cards.
- **Per-project case-study pages** at `/work/[slug]` (the content model already
  has slugs).
- **Postgres + Prisma + an auth-gated `/admin`** for editing content without a
  redeploy.
- **Analytics** — `@vercel/analytics` is a one-line add.
