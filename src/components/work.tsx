import { ArrowUpRight } from "lucide-react";
import { featuredProjects, moreProjects } from "@/content/site";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

const cases = featuredProjects.slice(0, 4);
const secondary = featuredProjects.slice(4);

export function Work() {
  return (
    <Section id="work" tone="soft">
      <SectionHeading
        eyebrow="Selected work"
        title="Four builds, in depth."
        lead="Each one below is a system that ran for real users or produced measured results. Problem, approach, outcome — the same way I'd walk you through it in an interview."
      />

      <div className="mt-16 space-y-6">
        {cases.map((project, i) => (
          <Reveal key={project.slug} as="article">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12">
                {/* identity column */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="h-px flex-1 bg-line" />
                    <span className="font-mono text-[11px] text-subtle">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-fg sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mono-label mt-3 text-gold">{project.kind}</p>

                  <p className="mt-5 text-[15px] leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] leading-none text-subtle"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.links && project.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-4">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* detail column */}
                <div className="lg:col-span-8">
                  {project.metrics && (
                    <dl className="mb-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-surface-2 px-5 py-4"
                        >
                          <dt className="mono-label text-subtle">
                            {metric.label}
                          </dt>
                          <dd className="mt-2 font-display text-xl font-bold tracking-tight text-fg">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="space-y-6 border-l border-line pl-5 sm:pl-7">
                    {(
                      [
                        ["Problem", project.problem],
                        ["Approach", project.approach],
                        ["Outcome", project.outcome],
                      ] as const
                    ).map(([label, body]) => (
                      <div key={label} className="relative">
                        <span
                          aria-hidden
                          className="absolute -left-[1.4375rem] top-1.5 h-1.5 w-1.5 rounded-full bg-accent sm:-left-[1.9375rem]"
                        />
                        <p className="mono-label text-accent">{label}</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">
                          {body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* research + analysis cards */}
      {secondary.length > 0 && (
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
              Research &amp; analysis
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {secondary.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.07} as="article">
                <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-lg font-semibold text-fg">
                      {project.name}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] text-subtle">
                      {project.period}
                    </span>
                  </div>
                  <p className="mono-label mt-2 text-gold">{project.kind}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.approach}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] leading-none text-subtle"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* more work */}
      <div className="mt-20">
        <Reveal>
          <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
            More things I&apos;ve built
          </h3>
        </Reveal>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
          {moreProjects.map((project, i) => (
            <Reveal key={project.name} as="li" delay={Math.min(i * 0.04, 0.2)}>
              <div className="grid gap-3 px-6 py-6 sm:grid-cols-12 sm:gap-6">
                <div className="sm:col-span-4">
                  <h4 className="font-display text-base font-semibold text-fg">
                    {project.name}
                  </h4>
                  <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-subtle">
                    {project.tags.join(" · ")}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted sm:col-span-8">
                  {project.blurb}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
