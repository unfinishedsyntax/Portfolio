import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import type { Project } from "@/data/portfolio";

export function ProjectVisual({ type }: { type: Project["visual"] }) {
  const reduce = useReducedMotion();
  const anim = (o: TargetAndTransition): TargetAndTransition => (reduce ? {} : o);

  return (
    <div
      aria-hidden
      className="relative h-40 w-full overflow-hidden rounded-xl border border-border bg-secondary/40"
    >
      <div className="grid-bg absolute inset-0 opacity-30" />
      <svg viewBox="0 0 320 160" className="absolute inset-0 size-full">
        {type === "fraud" && (
          <g>
            {Array.from({ length: 16 }).map((_, i) => {
              const x = 25 + (i % 8) * 38;
              const y = 40 + Math.floor(i / 8) * 60;
              const fraud = i === 5 || i === 12;
              return (
                <g key={i}>
                  <line x1={x} y1={y} x2={x + 38} y2={y + (i % 2 ? 20 : -20)} stroke="currentColor" className="text-primary/30" />
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={fraud ? 6 : 4}
                    className={fraud ? "fill-destructive" : "fill-primary/70"}
                    animate={anim({ opacity: [0.5, 1, 0.5] })}
                    transition={{ duration: 2.5, delay: i * 0.12, repeat: Infinity }}
                  />
                </g>
              );
            })}
          </g>
        )}
        {type === "risk" && (
          <g>
            {[36, 74, 112, 150, 188, 226, 264].map((x, i) => (
              <motion.rect
                key={x}
                x={x}
                width={22}
                rx={4}
                className={i % 3 === 0 ? "fill-violet/80" : "fill-primary/70"}
                initial={{ height: 0, y: 130 }}
                whileInView={{ height: 24 + ((i * 17) % 80), y: 130 - (24 + ((i * 17) % 80)) }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
              />
            ))}
            <line x1="20" y1="130" x2="300" y2="130" className="stroke-border" />
          </g>
        )}
        {type === "chatbot" && (
          <g>
            {[0, 1, 2].map((i) => (
              <motion.rect
                key={i}
                x={i % 2 ? 150 : 30}
                y={28 + i * 38}
                width={140}
                height={26}
                rx={13}
                className={i % 2 ? "fill-violet/40" : "fill-primary/40"}
                initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.25, duration: 0.5 }}
              />
            ))}
            <motion.circle
              cx="290"
              cy="130"
              r="8"
              className="fill-cyan"
              animate={anim({ scale: [1, 1.25, 1] })}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </g>
        )}
        {type === "pipeline" && (
          <g>
            <line x1="20" y1="80" x2="300" y2="80" className="stroke-border" strokeWidth="2" />
            {[60, 130, 200, 270].map((x, i) => (
              <g key={x}>
                <rect x={x - 18} y={62} width={36} height={36} rx={8} className="fill-card stroke-primary/50" />
                <motion.circle
                  cx={x}
                  cy={80}
                  r={5}
                  className="fill-cyan"
                  animate={anim({ opacity: [0.3, 1, 0.3] })}
                  transition={{ duration: 1.8, delay: i * 0.4, repeat: Infinity }}
                />
              </g>
            ))}
            <motion.circle
              cx={20}
              cy={80}
              r={4}
              className="fill-violet"
              animate={anim({ x: [0, 280] })}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            />
          </g>
        )}
        {type === "sector" && (
          <g>
            <motion.path
              d="M20 120 L70 96 L120 108 L170 62 L220 78 L270 40 L300 52"
              fill="none"
              strokeWidth="2.5"
              className="stroke-cyan"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
            <motion.path
              d="M20 140 L70 130 L120 134 L170 112 L220 118 L270 96 L300 104"
              fill="none"
              strokeWidth="2"
              className="stroke-violet/70"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
