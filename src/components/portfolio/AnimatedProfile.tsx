import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { BarChart3, LineChart, PieChart } from "lucide-react";
import avatar from "@/assets/avatar.png";

export function AnimatedProfile() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 18 });
  const y = useSpring(my, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx * 14);
      my.set(ny * 10);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[26rem]"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      style={{ x, y }}
    >
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-primary/25 blur-3xl animate-pulse-glow"
      />
      <div
        aria-hidden
        className="animate-ring-spin absolute inset-0 rounded-full border border-dashed border-primary/40"
      />
      <div
        aria-hidden
        className="animate-ring-spin-rev absolute inset-[7%] rounded-full border border-cyan/30"
      >
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_2px_currentColor]" />
        <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet" />
      </div>

      <motion.img
        src={avatar}
        alt="Illustrated anime-style portrait of Ashutosh Kumar working at a futuristic data interface"
        width={1024}
        height={1024}
        className="relative z-10 size-full object-contain drop-shadow-[0_24px_60px_rgba(60,90,255,0.35)]"
        animate={reduce ? {} : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {[
        { Icon: LineChart, cls: "left-0 top-[18%]", d: 0 },
        { Icon: BarChart3, cls: "right-0 top-[34%]", d: 1.4 },
        { Icon: PieChart, cls: "left-[6%] bottom-[14%]", d: 2.6 },
      ].map(({ Icon, cls, d }, i) => (
        <motion.div
          key={i}
          aria-hidden
          className={`glass absolute z-20 rounded-xl p-2.5 ${cls}`}
          animate={reduce ? {} : { y: [0, -12, 0] }}
          transition={{ duration: 5 + i, delay: d, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className="size-4 text-cyan" />
        </motion.div>
      ))}
    </motion.div>
  );
}
