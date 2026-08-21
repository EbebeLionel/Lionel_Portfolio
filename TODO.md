# Open items

Things the build needs from you that I couldn't verify.

## Required before sharing the link

- [ ] **Résumé PDF** — replace the placeholder at
      `public/Lionel-Ebebe-Resume.pdf`.
- [ ] **Domain** — `site.url` in `src/content/site.ts` is currently
      `https://lionelebebe.com`. Change it to whatever you actually register.
- [ ] **Public email** — the site uses `em3820@columbia.edu` everywhere. If you
      want a personal address public instead, change `site.email`.

## Content to confirm

- [ ] **Employment dates and titles.** I inferred these:
      - Froglet Games — "UI Developer (Unity / C#)", 2024
      - Freelance / Contract — "Full-stack & Integrations Engineer", 2024–Present
      - ADG platform — 2024–2026
      - CWA platform — 2025–2026
      Recruiters read date ranges closely. Correct them in `src/content/site.ts`
      (`experience` and `featuredProjects`).
- [ ] **Location.** Set to "New York, NY". Change if you'd rather show
      "New York, NY (open to relocation)" or similar.
- [ ] **Languages list.** I added `SQL` to Languages and `C` to the MPI project.
      Drop them if that overstates it. If you've done real Java or C++ for
      interview prep, add it — Google screens for it.
- [ ] **Project links.** Every project supports a `links` array
      (`{ label, href }`) that renders as buttons on the case card. None are
      filled in — live demos and repo links are the single highest-value
      addition you can make here.
- [ ] **Screenshots.** The cases are text-only right now. One good screenshot
      per flagship project would do a lot; drop them in `public/` and add an
      `next/image` block to the case card.
- [ ] **SVG interactive map client** — mentioned in the brief without a name.
      Add to `moreProjects` if you want it listed.
- [ ] **VoxelVerse / NIDS-VAE dates** — currently undated in the "more" list.

## Deliberate choices you may want to revisit

- The AI/ML skill note claims RNN/GRU/Transformer architectures "written from
  scratch" — make sure you can walk through one on a whiteboard, because that
  line invites the question.
- Skill percentage bars were left out on purpose: they're unverifiable and read
  as filler to engineers. The grouped chips say the same thing more credibly.
- There's no headshot. The hero uses a terminal-style spec card instead. If you
  want a photo, the right column of `src/components/hero.tsx` is where it goes.
