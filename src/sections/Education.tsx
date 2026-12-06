import { motion } from "motion/react";
import { Award, GraduationCap } from "lucide-react";
import { education, recognition } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";
import { DrawLine, Kicker, MaskLines } from "../components/ui";
import { ease } from "../lib/motion";

export function Education() {
  return <section id="education" className="bg-(--color-slate)">
    <div className="section-wrap education-wrap">
      <div className="mb-12 grid gap-6 md:grid-cols-[.65fr_1.35fr]"><div><Kicker>Education</Kicker><MaskLines className="section-title mt-5" lines={["Learning the", "language of systems."]} /></div><div className="flex flex-col justify-end"><ScrollReveal delay={0.1}><p className="section-copy max-w-xl">A foundation in electronics and communications, alongside the software tools I use to make ideas work.</p></ScrollReveal></div></div>
      <ScrollReveal><article className="relative grid gap-6 py-7 md:grid-cols-[4rem_1fr_auto] md:items-start"><DrawLine position="top" className="bg-[#171212]/20" /><DrawLine position="bottom" delay={0.15} className="bg-[#171212]/20" /><motion.span className="inline-flex" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.25, ease }}><GraduationCap size={32} strokeWidth={1.4} className="text-(--color-accent)" /></motion.span><div><h3 className="font-display text-2xl md:text-3xl">{education.degree} in {education.field}</h3><p className="mt-2 text-(--color-muted)">{education.school}</p><p className="mt-5 text-xs font-bold uppercase tracking-wider text-(--color-muted)">Tools & technologies</p><p className="mt-2 max-w-3xl leading-relaxed">{education.tools.join(" · ")}</p></div><p className="font-display text-xl text-(--color-accent)">{education.period}</p></article></ScrollReveal>
      <div className="mx-auto mt-10 w-full max-w-[58rem] md:mt-12">
        <ScrollReveal><h3 className="mb-4 px-5 font-display text-2xl md:mb-5 lg:px-6">Achievements & recognition</h3></ScrollReveal>
        <div className="grid divide-y divide-[#171212]/15 border-y border-[#171212]/15 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {recognition.map((r,i) => <ScrollReveal key={r.title} delay={i*.08}><article className="hover-line group relative px-5 py-5 lg:px-6 lg:py-5"><Award size={19} className="mb-4 text-(--color-brass) transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" /><h4 className="font-display text-xl">{r.title}</h4><p className="section-copy mt-2 text-sm">{r.text}</p></article></ScrollReveal>)}
        </div>
      </div>
    </div>
  </section>;
}
