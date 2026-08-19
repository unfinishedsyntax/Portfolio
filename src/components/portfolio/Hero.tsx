import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { heroWidgets, profile } from "@/data/portfolio";
import { AnimatedProfile } from "./AnimatedProfile";
import { ParticleField } from "./shared";

const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
      style={{ backgroundImage: "var(--gradient-hero)" }}
    >
      <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />
      <ParticleField count={30} />

      <div className="section-shell relative grid items-center gap-14 py-0 lg:grid-cols-2">
        <div className="order-1 lg:order-2">
          <AnimatedProfile />
        </div>

        <motion.div
          className="order-2 lg:order-1"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.13, delayChildren: 0.35 } } }}
        >
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan"
          >
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            <span className="text-gradient">Ashutosh Kumar</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 text-xl font-semibold text-foreground sm:text-2xl"
          >
            {profile.title}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"
          >
            {profile.positioning}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.description}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="glass glass-hover inline-flex min-h-11 items-center rounded-full px-6 py-3 text-sm font-semibold text-foreground"
            >
              Let&apos;s Connect
            </button>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex items-center gap-3">
            {[
              { href: profile.github, Icon: Github, label: "GitHub profile" },
              { href: profile.linkedin, Icon: Linkedin, label: "LinkedIn profile" },
              { href: `mailto:${profile.email}`, Icon: Mail, label: "Send an email" },
            ].map(({ href, Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="glass glass-hover inline-flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                >
                  <Icon className="size-[18px]" aria-hidden />
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.ul
            variants={item}
            className="mt-10 flex flex-wrap gap-2"
            aria-label="Highlighted data points"
          >
            {heroWidgets.map((w, i) => (
              <motion.li
                key={w}
                className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + (i % 3), delay: i * 0.35, repeat: Infinity, ease: "easeInOut" }}
              >
                {w}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
