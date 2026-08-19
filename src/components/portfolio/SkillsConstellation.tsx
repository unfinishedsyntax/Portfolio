import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { skillGroups, skills } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./shared";
import { cn } from "@/lib/utils";

const groupColor: Record<string, string> = {
  "Programming & SQL": "text-cyan border-cyan/40",
  "Data Visualization": "text-violet border-violet/40",
  "Machine Learning": "text-primary border-primary/50",
  "Risk Modeling": "text-cyan border-cyan/40",
  "Data Engineering / Quality": "text-violet border-violet/40",
  "Generative AI": "text-primary border-primary/50",
  "Cloud / Tools": "text-cyan border-cyan/40",
};

export function SkillsConstellation() {
  const reduce = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const ring1 = skills.slice(0, 9);
  const ring2 = skills.slice(9, 18);
  const ring3 = skills.slice(18);

  const rings = [
    { items: ring1, radius: 148, duration: 46 },
    { items: ring2, radius: 226, duration: 66 },
    { items: ring3, radius: 300, duration: 88 },
  ];

  const isDim = (group: string) => Boolean(activeGroup) && activeGroup !== group;

  return (
    <section id="skills" className="relative overflow-hidden">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Skills Constellation"
          subtitle="A working toolkit spanning modeling, analytics engineering and business intelligence. Filter by discipline or hover a node to see how it is used."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveGroup(null)}
              className={cn(
                "glass min-h-11 rounded-full px-4 text-xs font-medium transition-colors",
                !activeGroup ? "text-foreground ring-1 ring-primary/50" : "text-muted-foreground",
              )}
            >
              All
            </button>
            {skillGroups.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGroup(activeGroup === g ? null : g)}
                className={cn(
                  "glass min-h-11 rounded-full px-4 text-xs font-medium transition-colors",
                  activeGroup === g ? "text-foreground ring-1 ring-primary/50" : "text-muted-foreground",
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Orbit view — large screens */}
        <div className="relative hidden h-[680px] items-center justify-center lg:flex">
          <div aria-hidden className="absolute size-72 rounded-full bg-primary/20 blur-3xl" />
          {rings.map((r) => (
            <div
              key={r.radius}
              aria-hidden
              className="absolute rounded-full border border-border"
              style={{ width: r.radius * 2, height: r.radius * 2 }}
            />
          ))}
          <div className="glass absolute z-20 flex size-36 flex-col items-center justify-center rounded-full text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Core</span>
            <span className="mt-1 px-4 text-sm font-bold text-gradient">DATA SCIENCE</span>
          </div>

          {rings.map((ring, ri) => (
            <motion.div
              key={ri}
              className="absolute"
              style={{ width: ring.radius * 2, height: ring.radius * 2 }}
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
              {...(reduce ? {} : { whileHover: { transition: { duration: ring.duration * 6 } } })}
            >
              {ring.items.map((s, i) => {
                const angle = (i / ring.items.length) * Math.PI * 2;
                const left = Math.round((ring.radius + Math.cos(angle) * ring.radius) * 100) / 100;
                const top = Math.round((ring.radius + Math.sin(angle) * ring.radius) * 100) / 100;
                const dim = isDim(s.group);
                return (
                  <motion.div
                    key={s.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}px`, top: `${top}px` }}
                    animate={reduce ? {} : { rotate: -360 }}
                    transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
                  >
                    <button
                      onMouseEnter={() => setHovered(s.name)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(s.name)}
                      onBlur={() => setHovered(null)}
                      className={cn(
                        "glass relative rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-300",
                        groupColor[s.group],
                        dim ? "opacity-25" : "opacity-100",
                        hovered === s.name && "scale-110 shadow-[var(--shadow-glow)]",
                        activeGroup === s.group && "ring-1 ring-primary/60",
                      )}
                    >
                      {s.name}
                      {hovered === s.name && (
                        <span className="glass absolute left-1/2 top-full z-30 mt-2 w-52 -translate-x-1/2 rounded-lg px-3 py-2 text-[11px] leading-snug text-muted-foreground">
                          {s.note}
                        </span>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          ))}
        </div>

        {/* Grid view — tablet & mobile */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
          {skills
            .filter((s) => !activeGroup || s.group === activeGroup)
            .map((s, i) => (
              <Reveal key={s.name} delay={Math.min(i * 0.03, 0.4)}>
                <div className={cn("glass glass-hover h-full rounded-xl border p-3", groupColor[s.group])}>
                  <p className="text-xs font-semibold text-foreground">{s.name}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.note}</p>
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
