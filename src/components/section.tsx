import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Section({
  id,
  children,
  className = "",
  tone = "base",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "soft";
}) {
  return (
    <section
      id={id}
      className={`${tone === "soft" ? "bg-bg-soft" : "bg-bg"} border-t border-line px-5 py-24 sm:px-8 sm:py-28 lg:py-36 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mono-label flex items-center gap-3 text-accent">
        {align === "left" && (
          <span aria-hidden className="h-px w-8 bg-accent/60" />
        )}
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-fg sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] leading-none text-muted">
      {children}
    </span>
  );
}
