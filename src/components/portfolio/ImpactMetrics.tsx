import { impactMetrics } from "@/data/portfolio";
import { Counter, ParticleField, Reveal, SectionHeading } from "./shared";

export function ImpactMetrics() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      />
      <ParticleField count={18} />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Results"
          title="Impact Through Data"
          subtitle="Measured improvements from specific roles and projects — each figure is tied to the context it came from."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {impactMetrics.map((m, i) => (
            <li key={m.label}>
              <Reveal delay={Math.min(i * 0.08, 0.4)} className="h-full">
                <article className="glass glass-hover h-full rounded-2xl p-6">
                  <p className="text-4xl font-bold text-gradient">
                    <Counter value={m.value} suffix={m.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">{m.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{m.context}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
