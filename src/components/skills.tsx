import { skillGroups } from "@/content/site";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Toolkit"
        title="What I reach for."
        lead="Grouped by the kind of problem it solves. Everything here has been used in something that shipped or was benchmarked — no aspirational entries."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.title}
            delay={(i % 3) * 0.07}
            className="group h-full"
          >
            <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-fg">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {group.note && (
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-gold">
                  {group.note}
                </p>
              )}

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[11.5px] leading-none text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
