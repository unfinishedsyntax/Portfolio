import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./shared";

export function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="relative">
      <div className="section-shell">
        <SectionHeading eyebrow="Career" title="Experience" />

        <div ref={ref} className="relative pl-10 sm:pl-14">
          <div aria-hidden className="absolute left-3 top-0 h-full w-px bg-border sm:left-5" />
          <motion.div
            aria-hidden
            style={{ scaleY, originY: 0 }}
            className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-cyan via-primary to-violet sm:left-5"
          />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.1}>
                <div className="relative">
                  <span
                    aria-hidden
                    className="glass absolute -left-10 top-1 flex size-8 items-center justify-center rounded-full sm:-left-14 sm:size-10"
                  >
                    <Briefcase className="size-4 text-cyan" />
                  </span>
                  <article className="glass glass-hover rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {job.role} — {job.company}
                      </h3>
                      <p className="text-xs font-medium uppercase tracking-widest text-cyan">
                        {job.period}
                      </p>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
