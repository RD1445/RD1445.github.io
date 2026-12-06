import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { profile } from "../data";
import { DrawLine, MaskLines } from "../components/ui";
import { ease, rise, scrollToId, stagger } from "../lib/motion";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // The portrait drifts up a few pixels as the hero scrolls away. Small on purpose.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const calm = reduceMotion ? false : undefined;

  return <section ref={ref} id="home" className="relative min-h-[92svh] pt-24 lg:min-h-screen">
    <div className="paper-grain pointer-events-none absolute inset-0 opacity-25" />
    <div className="section-wrap relative grid min-h-[calc(92svh-6rem)] items-center gap-12 py-12 md:grid-cols-[1.05fr_.95fr] lg:min-h-[calc(100svh-6rem)]">
      <motion.div variants={stagger(0.08, 0.05)} initial={reduceMotion ? false : "hidden"} animate="show" className="order-2 md:order-1">
        <motion.p variants={rise} className="section-kicker mb-6 flex items-center gap-3">
          <motion.span aria-hidden className="h-px w-9 origin-left bg-(--color-brass)" initial={calm ?? { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.25, ease }} />
          AI Developer &amp; Data Engineer
        </motion.p>
        <MaskLines tag="h1" mode="inherit" delay={0.05} pad={["0.12em", "0.2em"]}
          className="font-display text-[clamp(3.6rem,8.3vw,7.7rem)] leading-[.83] tracking-[-.075em]"
          lines={["Building", "intelligent", <span className="text-(--color-accent)">systems.</span>]} />
        <motion.div variants={rise} className="mt-8 max-w-xl border-l-2 border-(--color-brass) pl-5">
          <p className="font-display text-xl leading-snug md:text-2xl">I’m {profile.name}, an engineer in the making focused on useful software and applied machine learning.</p>
          <p className="section-copy mt-3 text-base">From industrial maintenance tools to computer vision and connected devices, I turn complex systems into practical products.</p>
        </motion.div>
        <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <motion.button whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} transition={{ duration: 0.16 }} onClick={() => scrollToId("projects")} className="group inline-flex items-center gap-2 bg-(--color-accent) px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#194846]">Explore my work <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" /></motion.button>
          <a href={profile.resume} download="Raghul_Deepan_Resume.pdf" className="group inline-flex items-center gap-2 text-sm font-semibold underline decoration-[#b78b4a] underline-offset-4 transition-colors hover:text-(--color-accent)"><Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" /> Download resume</a>
        </motion.div>
        <motion.div variants={rise} className="mt-8 flex gap-5 text-sm">
          <a className="editorial-link group inline-flex items-center gap-1" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
          <a className="editorial-link group inline-flex items-center gap-1" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
        </motion.div>
      </motion.div>

      <motion.div style={reduceMotion ? undefined : { y: drift }} className="relative order-1 mx-auto w-full max-w-[480px] md:order-2">
        {/* The brass frame slides out from behind the portrait; the portrait wipes in from the bottom while settling from a slight zoom. */}
        <motion.div aria-hidden className="absolute -right-3 -top-3 h-full w-full border border-(--color-brass) md:-right-5 md:-top-5"
          initial={calm ?? { opacity: 0, x: -14, y: 14 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }} />
        <motion.div className="relative bg-(--color-slate) p-2"
          initial={calm ?? { clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1, delay: 0.15, ease }}>
          <motion.img src="/img/raghul.png" alt="Raghul Deepan standing beside a Royal Enfield motorcycle" width={1080} height={916} fetchPriority="high"
            initial={calm ?? { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.4, delay: 0.15, ease }}
            className="aspect-[4/4.3] w-full object-cover object-[55%_30%]" />
        </motion.div>
        <motion.div className="absolute -bottom-5 -left-3 bg-(--color-canvas) px-4 py-3 shadow-sm md:-left-8"
          initial={calm ?? { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.95, ease }}>
          <p className="section-kicker">Based in</p><p className="font-display text-lg">{profile.location}</p>
        </motion.div>
      </motion.div>
    </div>
    <div className="section-wrap !py-0"><div className="relative flex items-center justify-between py-4 text-xs text-(--color-muted)"><DrawLine position="top" delay={0.4} /><span>Portfolio · 2026</span><span>Scroll to explore ↓</span></div></div>
  </section>;
}
