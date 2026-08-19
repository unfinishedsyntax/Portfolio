import { Github } from "lucide-react";
import { profile, repos } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./shared";

const sorted = [...repos].sort((a, b) => a.priority - b.priority).slice(0, 12);

export function GithubProjects() {
  return (
    <section className="relative">
      <div className="section-shell pt-0">
        <SectionHeading
          eyebrow="Open source"
          title="More From GitHub"
          subtitle="Public repositories, prioritised toward data science, machine learning, AI, SQL and business intelligence work."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={Math.min(i * 0.06, 0.4)} className="h-full">
                <article className="glass glass-hover flex h-full flex-col rounded-2xl p-5">
                  <h3 className="break-words text-sm font-semibold text-foreground">{r.name}</h3>
                  {r.language && (
                    <p className="mt-1 text-xs text-muted-foreground">{r.language}</p>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`${profile.github}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-medium text-cyan hover:underline"
                  >
                    <Github className="size-4" aria-hidden /> View on GitHub
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-8">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="glass glass-hover inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold text-foreground"
          >
            <Github className="size-4" aria-hidden /> github.com/unfinishedsyntax
          </a>
        </Reveal>
      </div>
    </section>
  );
}
