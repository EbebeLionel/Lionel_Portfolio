import { GraduationCap, Languages, MapPin, Terminal } from "lucide-react";
import { about, education, site, stats } from "@/content/site";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

const facts = [
  {
    Icon: GraduationCap,
    label: "Education",
    value: `${education.school} SEAS — ${education.degree}, ${education.period}`,
  },
  { Icon: MapPin, label: "Based in", value: site.location },
  {
    Icon: Languages,
    label: "Languages",
    value: "English · Français · Cameroonian Pidgin",
  },
  {
    Icon: Terminal,
    label: "Working on",
    value: "Retrieval systems, payment infrastructure, distributed simulation",
  },
];

export function About() {
  return (
    <Section id="about" tone="soft">
      <SectionHeading
        eyebrow="About"
        title="Range across the stack, depth where the data lives."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-5 lg:col-span-7">
          {about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-surface px-4 py-6">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-bold tracking-tight text-accent">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-xs leading-snug text-subtle">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {facts.map(({ Icon, label, value }) => (
              <li key={label} className="flex gap-4 px-5 py-5">
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden
                />
                <div>
                  <p className="mono-label text-subtle">{label}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg">
                    {value}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl border border-line bg-surface px-5 py-5">
            <p className="mono-label text-subtle">Relevant coursework</p>
            <p className="mt-2 font-mono text-[13px] leading-relaxed text-muted">
              {education.coursework.join(" · ")}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
