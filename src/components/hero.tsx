"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./icons";

const specs: [string, string][] = [
  ["education", "Columbia SEAS — CS + Applied Math '27"],
  ["focus", "full-stack · retrieval · payments"],
  ["shipped", "StayNova — 200+ users"],
  ["measured", "Recall@5 82–87% · MRR 0.74–0.82"],
  ["stack", "TypeScript · Python · Postgres"],
  ["languages", "English · Français · Pidgin"],
];

export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
          },
        };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-bg px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-44"
    >
      {/* backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{
          background:
            "radial-gradient(60% 55% at 22% 8%, var(--glow), transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg))",
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <motion.p
            {...rise(0)}
            className="mono-label inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1.5 text-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {site.availability}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-7 font-display text-[2.75rem] font-bold leading-[0.95] tracking-tight text-fg sm:text-6xl lg:text-7xl"
          >
            Lionel
            <br />
            Ebebe<span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            {...rise(0.14)}
            className="mt-6 max-w-xl font-display text-xl font-medium leading-snug text-fg/90 sm:text-2xl"
          >
            Full-stack &amp; ML-adjacent engineer shipping{" "}
            <span className="relative whitespace-nowrap text-accent">
              real products
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-0.5 h-px bg-accent/50"
              />
            </span>
            , not demos.
          </motion.p>

          <motion.p
            {...rise(0.2)}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {site.tagline}
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
            >
              See the work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a
              href={site.resume}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
            >
              Résumé (PDF)
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </motion.div>

          <motion.div
            {...rise(0.32)}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="mono-label text-subtle">Find me</span>
            <div className="flex items-center gap-2">
              {[
                { href: site.github, label: "GitHub", Icon: GithubIcon },
                { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* spec card */}
        <motion.div
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, y: 26 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  duration: 0.8,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                },
              })}
          className="lg:col-span-5"
        >
          <div className="accent-glow overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="ml-2 font-mono text-[11px] text-subtle">
                lionel@portfolio — whoami
              </span>
            </div>
            <dl className="divide-y divide-line font-mono text-[13px]">
              {specs.map(([key, value]) => (
                <div
                  key={key}
                  className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3.5 sm:px-5"
                >
                  <dt className="text-accent">{key}</dt>
                  <dd className="text-muted">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line bg-surface-2 px-4 py-3 font-mono text-[12px] text-subtle sm:px-5">
              <span className="text-gold">$</span> open to SWE internships
              &amp; new-grad roles<span className="ml-0.5 animate-pulse">_</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
