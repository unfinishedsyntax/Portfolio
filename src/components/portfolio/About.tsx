import { aboutStats } from "@/data/portfolio";
import { Counter, Reveal, SectionHeading } from "./shared";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="Turning Data Into Decisions"
          subtitle="Data Scientist with hands-on experience in credit and financial risk analytics, predictive modeling, and BI dashboarding. Experienced in moving between data cleaning, feature engineering, model building, and stakeholder-facing dashboards."
        />

        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
            <div className="animate-data-stream flex w-[200%] gap-6 font-mono text-[11px] text-primary/40">
              {Array.from({ length: 2 }).map((_, k) => (
                <div key={k} className="flex w-1/2 shrink-0 justify-around">
                  {["0.994", "SELECT *", "ROC-AUC", "df.groupby()", "SMOTE", "KPI", "p(default)", "ETL"].map(
                    (t) => (
                      <span key={t}>{t}</span>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="glass glass-hover h-full rounded-2xl p-6">
                  <p className="text-4xl font-bold text-gradient">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
