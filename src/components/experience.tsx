import { Award, Briefcase, GraduationCap } from "lucide-react";
import { certifications, education, experience } from "@/content/site";
import { Reveal } from "./reveal";
import { Section, SectionHeading } from "./section";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Track record"
        title="Where I've done the work."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* experience */}
        <div className="lg:col-span-7">
          <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
            <Briefcase className="h-4 w-4 text-accent" aria-hidden />
            Experience
          </h3>

          <ol className="mt-7 space-y-5 border-l border-line pl-6 sm:pl-8">
            {experience.map((role, i) => (
              <Reveal key={role.org} as="li" delay={i * 0.06}>
                <div className="relative rounded-xl border border-line bg-surface p-6">
                  <span
                    aria-hidden
                    className="absolute -left-[1.8125rem] top-8 h-2 w-2 rounded-full bg-accent ring-4 ring-bg sm:-left-[2.3125rem]"
                  />
                  <p className="mono-label text-subtle">{role.period}</p>
                  <h4 className="mt-2.5 font-display text-lg font-semibold leading-tight text-fg">
                    {role.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {role.org}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden
                          className="absolute left-0 top-[0.55rem] h-1 w-1 rounded-full bg-line-strong"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* education + certs */}
        <div className="lg:col-span-5">
          <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
            <GraduationCap className="h-4 w-4 text-accent" aria-hidden />
            Education
          </h3>

          <Reveal className="mt-7">
            <div className="rounded-xl border border-line bg-surface p-6">
              <p className="mono-label text-subtle">{education.period}</p>
              <h4 className="mt-2.5 font-display text-lg font-semibold leading-tight text-fg">
                {education.degree}
              </h4>
              <p className="mt-1 text-sm font-medium text-accent">
                {education.school}
              </p>
              <p className="mt-1 text-sm text-muted">{education.division}</p>
            </div>
          </Reveal>

          <h3 className="mt-12 flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
            <Award className="h-4 w-4 text-accent" aria-hidden />
            Certifications
          </h3>

          <Reveal className="mt-7">
            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-start justify-between gap-4 px-6 py-4"
                >
                  <span className="text-sm leading-snug text-fg">
                    {cert.name}
                  </span>
                  <span className="mono-label shrink-0 pt-0.5 text-subtle">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
