import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./shared";

export function Education() {
  return (
    <section id="education" className="relative">
      <div className="section-shell">
        <SectionHeading eyebrow="Background" title="Education" />

        <Reveal>
          <article className="glass glass-hover relative overflow-hidden rounded-2xl p-6 sm:p-8">
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 size-full opacity-20"
              viewBox="0 0 600 240"
            >
              <g className="stroke-primary" fill="none" strokeWidth="1">
                <path d="M0 40 H120 V90 H240 V30 H420 V120 H600" />
                <path d="M0 190 H90 V140 H260 V200 H460 V150 H600" />
              </g>
              <g className="fill-cyan">
                {[120, 240, 420, 90, 260, 460].map((x, i) => (
                  <circle key={i} cx={x} cy={i < 3 ? [40, 90, 30][i] : [190, 140, 200][i - 3]} r="4" />
                ))}
              </g>
            </svg>

            <div className="relative flex flex-wrap items-start gap-4">
              <span className="glass flex size-12 items-center justify-center rounded-xl">
                <GraduationCap className="size-5 text-cyan" aria-hidden />
              </span>
              <div className="min-w-[16rem] flex-1">
                <h3 className="text-lg font-semibold text-foreground">{education.degree}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{education.school}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-cyan">
                  {education.year} · CGPA {education.cgpa}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {education.coursework.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>

        <h3 className="mt-14 mb-6 text-xl font-semibold text-foreground">Certifications</h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={i * 0.1}>
                <article className="glass glass-hover flex items-center gap-4 rounded-2xl p-5">
                  <span className="glass flex size-11 items-center justify-center rounded-xl">
                    <Award className="size-5 text-violet" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.issuer}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
