import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Reveal, Badge, SectionHead, Stagger } from "../components/ui";
import { rise, stagger } from "../lib/motion";
import { experience } from "../data";

export function Experience() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  // The timeline rule draws itself as the list scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Experience" title={<>Internships & <span className="grad-text">community.</span></>} />
      <ol ref={ref} className="relative ml-3 border-l border-white/10">
        <motion.div aria-hidden style={{ scaleY: reduce ? 1 : draw }} className="absolute -left-px top-0 bottom-0 w-px origin-top bg-gradient-to-b from-sky-400 via-violet-500 to-cyan-400" />
        {experience.map((e, i) => (
          <li key={e.org} className="mb-10 ml-8 last:mb-0">
            <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ type: "spring", stiffness: 380, damping: 16, delay: i * 0.05 }}
              className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-(--color-accent) shadow-[0_0_16px_3px_rgba(56,189,248,.6)]" />
            <Reveal delay={i * 0.05}>
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">{e.org}</h3>
                  <span className="font-mono text-sm text-(--color-accent)">{e.period}</span>
                </div>
                <p className="text-slate-300">{e.role} · <span className="text-(--color-muted)">{e.place}</span></p>
                <motion.ul className="mt-4 space-y-2" variants={stagger(0.07, 0.2)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
                  {e.points.map((p) => <motion.li key={p} variants={rise} className="flex gap-2 text-(--color-muted)"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />{p}</motion.li>)}
                </motion.ul>
                {e.tech.length > 0 && <Stagger className="mt-4 flex flex-wrap gap-2" step={0.035} delay={0.3}>{e.tech.map((t) => <Badge key={t}>{t}</Badge>)}</Stagger>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
