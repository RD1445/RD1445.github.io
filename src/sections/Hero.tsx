import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { ArrowDown, Download } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon, Typewriter } from "../components/ui";
import { ease, maskUp, press, rise, scrollToId, stagger } from "../lib/motion";

/**
 * One word of the headline, sliding up from behind a clipped line. Splitting per word keeps the original line breaking.
 * `part` paints a slice of the shared gradient so "Intelligent Systems." still reads as one continuous gradient.
 */
function Word({ children, part }: { children: string; part?: "start" | "end" }) {
  return (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
      <motion.span variants={maskUp} className={`inline-block ${part ? "grad-text" : ""}`}
        style={part ? { backgroundSize: "190% 100%", backgroundPosition: part === "start" ? "0% 0" : "100% 0" } : undefined}>{children}</motion.span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 20 });

  // Gentle tilt toward the pointer. Mouse only, so touch scrolling is never affected.
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
  };
  const untilt = () => { rx.set(0); ry.set(0); };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="grid-bg absolute inset-0" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}
        className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" style={{ animation: "float 9s ease-in-out infinite" }} />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.2 }}
        className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]" style={{ animation: "float 11s ease-in-out infinite" }} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="show">
          <motion.p variants={rise} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> B.Tech ECE · VIT Chennai
          </motion.p>
          <motion.h1 variants={stagger(0.07)}
            className="font-display text-5xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl">
            <Word>Building</Word>{" "}<Word part="start">Intelligent</Word>{" "}<Word part="end">Systems.</Word>{" "}
            <Word>Engineering</Word>{" "}<Word>Real-World</Word>{" "}<Word>Solutions.</Word>
          </motion.h1>
          <motion.p variants={rise} className="mt-5 font-mono text-lg text-(--color-accent) md:text-xl">
            Hi, I'm {profile.name} — <Typewriter words={profile.roles} />
          </motion.p>
          <motion.p variants={rise} className="mt-5 max-w-xl text-lg leading-relaxed text-(--color-muted)">
            I build RAG systems, machine learning models and backend services, from predictive maintenance platforms to computer vision and reinforcement learning.
          </motion.p>
          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button {...press} whileHover={{ y: -2, scale: 1.03 }} onClick={() => scrollToId("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-[0_0_30px_-5px_rgba(56,189,248,.6)]">
              Explore My Work <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>
            <motion.a {...press} href={profile.resume} download="Raghul_Deepan_Resume.pdf" className="glass group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors hover:bg-white/10">
              <Download size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" /> Download Resume
            </motion.a>
            <div className="flex gap-2">
              <motion.a {...press} whileHover={{ y: -2, scale: 1.08 }} href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="glass rounded-full p-3 transition-colors hover:text-(--color-accent)"><GithubIcon /></motion.a>
              <motion.a {...press} whileHover={{ y: -2, scale: 1.08 }} href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="glass rounded-full p-3 transition-colors hover:text-(--color-accent)"><LinkedinIcon /></motion.a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-md">
          <motion.div onPointerMove={tilt} onPointerLeave={untilt} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.6 }}
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-sky-500/50 via-violet-500/30 to-transparent blur-xl" />
            {/* The frame opens from an inset window while the photo settles from a slight zoom. */}
            <motion.div initial={{ clipPath: "inset(14% 14% 14% 14% round 2rem)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
              transition={{ duration: 1, delay: 0.35, ease }} className="glass relative overflow-hidden rounded-[2rem] p-2">
              <motion.img src="/img/raghul.png" alt="Raghul Deepan standing beside a Royal Enfield motorcycle" width={1080} height={916}
                initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 1.3, delay: 0.35, ease }}
                className="aspect-[4/5] w-full rounded-[1.6rem] object-cover" style={{ objectPosition: "55% 30%" }} fetchPriority="high" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
