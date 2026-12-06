import { skills } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";
import { DrawLine, Kicker, MaskLines } from "../components/ui";

export function Skills() {
  return <section id="skills" className="section-wrap">
    <div className="mb-12 grid gap-6 md:grid-cols-[.65fr_1.35fr]"><div><Kicker>Skills</Kicker><MaskLines className="section-title mt-5" lines={["Tools for", "the work."]} /></div><ScrollReveal delay={0.1} className="self-end"><p className="section-copy max-w-xl">A broad working toolkit across programming, machine learning, data and product development.</p></ScrollReveal></div>
    <div className="relative"><DrawLine position="top" />{skills.map((g,i)=><ScrollReveal key={g.title} delay={i*.04}><article className="skill-row hover-line group relative grid gap-3 py-5 md:grid-cols-[3rem_16rem_1fr] md:gap-6"><DrawLine delay={0.1} /><span className="font-display text-lg text-(--color-brass) transition-transform duration-500 group-hover:scale-110">{String(i+1).padStart(2,"0")}</span><h3 className="font-semibold transition-transform duration-500 group-hover:translate-x-1.5">{g.title}</h3><p className="leading-relaxed text-(--color-muted)">{g.items.join(" · ")}</p></article></ScrollReveal>)}</div>
  </section>;
}
