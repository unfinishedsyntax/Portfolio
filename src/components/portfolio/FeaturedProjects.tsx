import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { profile, projects, type Project } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal, SectionHeading } from "./shared";
import { cn } from "@/lib/utils";

function TiltCard({
  project,
  featured,
  index,
  onOpen,
}: {
  project: Project;
  featured?: boolean | undefined;
  index: number;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={Math.min(index * 0.1, 0.4)} className={cn(featured && "lg:col-span-2")}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="glass glass-hover group h-full rounded-2xl p-5 sm:p-6"
      >
        <ProjectVisual type={project.visual} />

        <h3 className="mt-5 text-lg font-semibold text-foreground sm:text-xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        {project.metrics && (
          <dl className={cn("mt-5 grid gap-3", featured ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2")}>
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-border bg-secondary/40 p-3">
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-lg font-bold text-gradient">{m.value}</dd>
                <p className="text-[11px] text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-foreground"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            onClick={onOpen}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            View details <ArrowUpRight className="size-4" aria-hidden />
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-muted-foreground opacity-0 transition-all duration-300 hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
          >
            <Github className="size-4" aria-hidden /> GitHub
          </a>
        </div>
      </motion.div>
    </Reveal>
  );
}

export function FeaturedProjects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Work"
          subtitle="Risk models, quality pipelines and analytics products built end-to-end — from raw data to stakeholder-ready output."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((p, i) => (
            <TiltCard
              key={p.title}
              project={p}
              featured={p.featured}
              index={i}
              onOpen={() => setOpen(p)}
            />
          ))}
        </div>
      </div>

      <Dialog open={Boolean(open)} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{open.title}</DialogTitle>
                <DialogDescription>{open.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-5 pt-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-cyan">Problem</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">{open.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-cyan">Approach</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">{open.approach}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-cyan">Key result</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">{open.result}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-cyan">Technology</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {open.tech.map((t) => (
                      <li key={t} className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
                >
                  <Github className="size-4" aria-hidden /> View GitHub profile
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
