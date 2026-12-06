import { motion } from "motion/react";
import { experience } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";
import { DrawLine, Kicker, MaskLines } from "../components/ui";
import { ease, rise, stagger } from "../lib/motion";

export function Experience() {
  return <section id="experience" className="section-wrap">
    <div className="mb-12 grid gap-6 md:grid-cols-[.65fr_1.35fr]"><div><Kicker>Experience</Kicker><MaskLines className="section-title mt-5" lines={["Work that", "meets the real world."]} /></div><ScrollReveal delay={0.1} className="self-end"><p className="section-copy max-w-xl">Building practical tools with teams working across software, machine learning and connected devices.</p></ScrollReveal></div>
    <div className="relative"><DrawLine position="top" />{experience.map((e,i) => <ScrollReveal key={e.org} delay={i*0.04}><article className="hover-line relative grid gap-4 py-8 md:grid-cols-[12rem_1fr] md:gap-10"><DrawLine delay={0.1} /><div><p className="font-display text-xl text-(--color-accent)">{e.period}</p><p className="mt-1 text-sm text-(--color-muted)">{e.place}</p></div><div><h3 className="font-display text-2xl">{e.org}</h3><p className="mt-1 font-semibold">{e.role}</p>
      <motion.ul className="mt-5 max-w-3xl space-y-3" variants={stagger(0.08, 0.15)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>{e.points.map((p) => <motion.li key={p} variants={rise} className="flex gap-3 leading-relaxed text-(--color-muted)"><motion.span aria-hidden className="mt-[.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-brass)" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.5, ease } } }} />{p}</motion.li>)}</motion.ul>
      {e.tech.length > 0 && <ScrollReveal delay={0.3}><p className="mt-5 text-xs leading-relaxed text-(--color-accent)">{e.tech.join(" · ")}</p></ScrollReveal>}</div></article></ScrollReveal>)}</div>
  </section>;
}
