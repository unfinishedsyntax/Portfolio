import { motion, useReducedMotion } from "motion/react";
import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./shared";

function DataGlobe() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
      <div className="absolute inset-[12%] rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
      <motion.svg
        viewBox="0 0 200 200"
        className="relative size-full"
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="100" r="78" className="fill-none stroke-primary/40" />
        {[20, 40, 60].map((rx) => (
          <ellipse key={rx} cx="100" cy="100" rx={rx} ry="78" className="fill-none stroke-cyan/25" />
        ))}
        {[-52, -26, 0, 26, 52].map((dy) => (
          <line key={dy} x1="24" y1={100 + dy} x2="176" y2={100 + dy} className="stroke-violet/25" />
        ))}
        {[
          [70, 60],
          [128, 82],
          [92, 132],
          [148, 118],
          [58, 108],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="3.5"
            className="fill-cyan"
            animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity }}
          />
        ))}
      </motion.svg>
    </div>
  );
}

export function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email Me", Icon: Mail, primary: true },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: profile.github, label: "GitHub", Icon: Github },
  ];

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Intelligent"
            subtitle="I'm open to opportunities in Data Science, AI/ML, Data Analytics, Financial Risk Analytics, and related roles."
            className="mb-8"
          />

          <Reveal>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-cyan" aria-hidden />
                <a href={`mailto:${profile.email}`} className="hover:text-foreground">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-cyan" aria-hidden />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-cyan" aria-hidden />
                {profile.location}
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map(({ href, label, Icon, primary }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className={
                    primary
                      ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                      : "glass glass-hover inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground"
                  }
                >
                  <Icon className="size-4" aria-hidden /> {label}
                </a>
              ))}
              <a
                href={profile.resume}
                download
                className="glass glass-hover inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground"
              >
                <Download className="size-4" aria-hidden /> Download Resume
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <DataGlobe />
        </Reveal>
      </div>
    </section>
  );
}
