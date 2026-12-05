import { motion } from "motion/react";
import { Reveal, SectionHead, spotMove } from "../components/ui";
import { pop, stagger } from "../lib/motion";
import { skills } from "../data";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Skills" title={<>The toolkit I <span className="grad-text">work with.</span></>} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.07}>
            <div onMouseMove={spotMove} className="glass spot h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <h3 className="mb-4 font-display text-lg font-bold">{g.title}</h3>
              <motion.div className="relative flex flex-wrap gap-2" variants={stagger(0.03, 0.15)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
                {g.items.map((s) => (
                  <motion.span key={s} variants={pop} whileHover={{ y: -2 }} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-sm text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white">{s}</motion.span>
                ))}
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
