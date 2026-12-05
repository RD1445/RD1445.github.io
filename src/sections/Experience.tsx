import { Reveal, Badge, SectionHead } from "../components/ui";
import { experience } from "../data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="Experience" title={<>Internships & <span className="grad-text">community.</span></>} />
      <ol className="relative ml-3 border-l border-white/10">
        {experience.map((e, i) => (
          <li key={e.org} className="mb-10 ml-8 last:mb-0">
            <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-(--color-accent) shadow-[0_0_16px_3px_rgba(56,189,248,.6)]" />
            <Reveal delay={i * 0.05}>
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">{e.org}</h3>
                  <span className="font-mono text-sm text-(--color-accent)">{e.period}</span>
                </div>
                <p className="text-slate-300">{e.role} · <span className="text-(--color-muted)">{e.place}</span></p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p) => <li key={p} className="flex gap-2 text-(--color-muted)"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />{p}</li>)}
                </ul>
                {e.tech.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{e.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
