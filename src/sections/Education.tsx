import { Award, GraduationCap } from "lucide-react";
import { Badge, Reveal, SectionHead, Stagger } from "../components/ui";
import { education, recognition } from "../data";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Education" title={<>Academic <span className="grad-text">background.</span></>} />
      <Reveal>
        <div className="glass flex flex-col gap-5 rounded-2xl p-6 md:flex-row md:items-start">
          <div className="rounded-xl bg-sky-500/15 p-3 text-(--color-accent)"><GraduationCap size={28} /></div>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold">{education.degree} in {education.field}</h3>
              <span className="font-mono text-sm text-(--color-accent)">{education.period}</span>
            </div>
            <p className="text-slate-300">{education.school}</p>
            <p className="mt-4 text-sm text-slate-400">Engineering tools & languages</p>
            <Stagger className="mt-2 flex flex-wrap gap-2" step={0.035} delay={0.2}>{education.tools.map((t) => <Badge key={t}>{t}</Badge>)}</Stagger>
          </div>
        </div>
      </Reveal>
      <Reveal className="mt-14 mb-6"><h3 className="font-display text-2xl font-bold">Achievements & recognition</h3></Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {recognition.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.07}>
            <div className="glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 active:scale-[0.99]">
              <Award className="mb-3 text-violet-400" />
              <h4 className="font-display text-lg font-bold">{r.title}</h4>
              <p className="mt-1 text-(--color-muted)">{r.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
