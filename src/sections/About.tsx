import { CountUp, DrawLine, Kicker, MaskLines, Rise, Stagger } from "../components/ui";
import { stats } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";

export function About() {
  return <section id="about" className="section-wrap">
    <div className="grid gap-10 md:grid-cols-[.65fr_1.35fr]">
      <div><Kicker>About</Kicker><MaskLines className="section-title mt-5" lines={["Curious by nature.", "Practical by design."]} /></div>
      <div className="max-w-3xl">
        <ScrollReveal delay={0.1}><p className="font-display text-2xl leading-snug md:text-3xl">I’m an Electronics and Communication Engineering student at VIT Chennai, building toward AI engineering and data analysis.</p></ScrollReveal>
        <ScrollReveal delay={0.2}><p className="section-copy mt-5">My hands-on work spans RAG systems, machine learning, backend services, computer vision and data pipelines. Hardware taught me to think in systems; software and AI let me turn that thinking into useful applications.</p></ScrollReveal>
      </div>
    </div>
    <Stagger className="relative mt-16 grid grid-cols-2 md:grid-cols-4" step={0.09}>
      <DrawLine position="top" /><DrawLine position="bottom" delay={0.15} />
      {stats.map((s) => <Rise key={s.label} className="border-b rule px-4 py-6 md:border-b-0 md:border-r last:md:border-r-0"><div className="font-display text-3xl tracking-tight text-(--color-accent) md:text-4xl"><CountUp value={s.value} /></div><p className="mt-2 max-w-[13rem] text-sm leading-snug text-(--color-muted)">{s.label}</p></Rise>)}
    </Stagger>
  </section>;
}
