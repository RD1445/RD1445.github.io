import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { profile, projects, type Project } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";
import { Kicker, MaskLines } from "../components/ui";
import { ease, rise, stagger } from "../lib/motion";

function ProjectDetails({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const detailsId = `project-details-${project.id}`;
  return <div id={detailsId} className="mt-5 border-t border-white/20 pt-4">
    <motion.button whileHover={reduceMotion ? undefined : { x: 2 }} whileTap={reduceMotion ? undefined : { scale: 0.99 }} transition={{ duration: 0.16 }} type="button" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)} className="flex min-h-11 w-full cursor-pointer items-center justify-between text-left text-sm font-semibold">
      {open ? "Hide project details" : "Explore project details"}<ChevronDown size={17} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
    </motion.button>
    <AnimatePresence initial={false}>
      {open && <motion.div key="details" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
        <motion.div className="pb-2 pt-3" variants={stagger(0.05, 0.08)} initial={reduceMotion ? false : "hidden"} animate="show"><motion.p variants={rise} className="text-sm leading-relaxed text-[#d7ddda]"><strong className="text-white">Problem. </strong>{project.problem}</motion.p><ul className="mt-4 space-y-2">{project.highlights.map((highlight) => <motion.li variants={rise} key={highlight} className="flex gap-3 text-sm leading-relaxed text-[#c1c9c5]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b78b4a]" />{highlight}</motion.li>)}</ul><motion.a variants={rise} className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-[#d2ab6b] transition-colors hover:text-white hover:underline" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> More on my GitHub <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></motion.a></motion.div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

function ProjectArt({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  // A dark curtain slides away to the right while the image settles from a slight zoom; hovering the card zooms it a touch.
  // (The wrapper is observed, not the clipped image, so lazy loading and in-view detection keep working.)
  return <motion.div className="project-visual relative" variants={stagger(0, 0)} initial={reduceMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-60px" }}>
    <motion.div className="h-full w-full" variants={{ hidden: { scale: 1.08 }, show: { scale: 1, transition: { duration: 1.1, ease } } }}>
      <img src={project.image.src} alt={project.image.alt} width={2752} height={1536} loading="lazy" decoding="async" className="project-visual__image transition-transform duration-700 ease-out group-hover/card:scale-[1.04]" />
    </motion.div>
    {!reduceMotion && <motion.span aria-hidden className="pointer-events-none absolute inset-0 origin-right bg-[#171212]" variants={{ hidden: { scaleX: 1 }, show: { scaleX: 0, transition: { duration: 0.9, ease } } }} />}
  </motion.div>;
}

export function Projects() {
  const reduceMotion = useReducedMotion();
  return <section id="projects" className="bg-[#171212] text-[#f2f3ee]">
    <div className="section-wrap"><div className="mb-12 grid gap-6 md:grid-cols-[.65fr_1.35fr]"><div><Kicker className="!text-[#b78b4a]">Selected work</Kicker><MaskLines className="section-title mt-5" lines={["Projects built", "to solve something."]} /></div><ScrollReveal delay={0.1} className="self-end"><p className="max-w-xl leading-relaxed text-[#c1c9c5]">A mix of applied machine learning, backend engineering and computer vision. Open each project for the problem and implementation details.</p></ScrollReveal></div>
      <div className="space-y-5">{projects.map((p,i)=><ScrollReveal key={p.id} delay={Math.min(i * 0.035, 0.12)}><article className={`group/card grid overflow-hidden border border-white/20 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[#b78b4a]/70 md:grid-cols-[.8fr_1.2fr] ${i===0?"md:grid-cols-[1fr_1fr]":""}`}>
        <ProjectArt project={p}/><motion.div className="p-5 md:p-8" variants={stagger(0.07, 0.2)} initial={reduceMotion ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-60px" }}><motion.div variants={rise} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#bfcac5]"><span className="text-[#d2ab6b]">{p.tag}</span>{p.context&&<span>{p.context}</span>}</motion.div><motion.h3 variants={rise} className="mt-3 font-display text-3xl tracking-tight md:text-4xl">{p.title}</motion.h3><motion.p variants={rise} className="mt-3 max-w-2xl leading-relaxed text-[#c1c9c5]">{p.summary}</motion.p><motion.p variants={rise} className="mt-4 text-xs leading-relaxed text-[#9ca9a3]">{p.tech.join(" · ")}</motion.p>
        <motion.div variants={rise}><ProjectDetails project={p} /></motion.div>
        </motion.div></article></ScrollReveal>)}</div>
    </div>
  </section>;
}
