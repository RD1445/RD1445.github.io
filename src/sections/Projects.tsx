import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Badge, GithubIcon, Reveal, SectionHead, Stagger, spotMove } from "../components/ui";
import { ease, rise, stagger } from "../lib/motion";
import { profile, projects } from "../data";

export function Projects() {
  const [open, setOpen] = useState<string | null>("smarta");
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Projects" title={<>Featured <span className="grad-text">work.</span></>}
        sub="Select a project to see the problem, the approach and what I contributed." />
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <Reveal key={p.id} delay={(i % 2) * 0.08} className={p.featured ? "lg:col-span-1" : ""}>
              <article onMouseMove={spotMove} className={`glass spot h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 active:scale-[0.99] ${p.featured ? "border-sky-400/30" : ""}`}>
                <div className="relative">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono uppercase tracking-wider text-(--color-accent)">{p.tag}</span>
                    {p.context && <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-violet-200">{p.context}</span>}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-(--color-muted)">{p.summary}</p>
                  <Stagger className="mt-4 flex flex-wrap gap-2" step={0.035} delay={0.1}>{p.tech.map((t) => <Badge key={t}>{t}</Badge>)}</Stagger>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                        <motion.div className="pt-5" variants={stagger(0.05, 0.1)} initial="hidden" animate="show">
                          <motion.div variants={rise}>
                            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">The problem</h4>
                            <p className="mt-1 text-slate-200">{p.problem}</p>
                          </motion.div>
                          <motion.h4 variants={rise} className="mt-4 font-mono text-xs uppercase tracking-wider text-slate-400">Key features & contributions</motion.h4>
                          <ul className="mt-2 space-y-2">
                            {p.highlights.map((h) => (
                              <motion.li key={h} variants={rise} className="flex gap-2 text-slate-200"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-accent)" />{h}</motion.li>
                            ))}
                          </ul>
                          <motion.a variants={rise} href={profile.github} target="_blank" rel="noopener noreferrer" className="group mt-5 inline-flex items-center gap-2 text-sm text-(--color-accent) hover:underline">
                            <GithubIcon size={16} /> More on my GitHub <ExternalLink size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </motion.a>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.button whileTap={{ scale: 0.96 }} onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white/90 hover:text-(--color-accent)">
                    {isOpen ? "Hide details" : "View details"} <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </motion.button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
