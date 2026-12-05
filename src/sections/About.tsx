import { GraduationCap, Cpu, Lightbulb } from "lucide-react";
import { Reveal, SectionHead } from "../components/ui";
import { stats } from "../data";

const cards = [
  { icon: GraduationCap, title: "Engineering foundation", text: "I'm pursuing a B.Tech in Electronics and Communications at VIT Chennai (2024–2028), working with Verilog HDL, MATI’m pursuing a B.Tech in Electronics and Communication Engineering at VIT Chennai (2024–2028), working with Python, TensorFlow, PyTorch, scikit-learn, FastAPI, and Flutter." },
  { icon: Cpu, title: "Drawn to software", text: "Hardware taught me how systems work. Software and AI let me build intelligent ones: RAG pipelines, predictive models, computer vision and IoT-connected apps." },
  { icon: Lightbulb, title: "Real problems, practical builds", text: "From industrial maintenance at Visteon to connected water-generation devices at AkvoSphere, I like turning messy real-world data into tools people can use." },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="About" title={<>Curious engineer, <span className="grad-text">builder at heart.</span></>}
        sub="I'm an AI engineer and data analyst in the making, comfortable across backend, frontend and machine learning, and always keen to pick up the next technology." />
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="glass h-full rounded-2xl p-6">
              <c.icon className="mb-4 text-(--color-accent)" />
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-(--color-muted)">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="rounded-2xl border border-white/10 p-5 text-center">
              <div className="grad-text font-display text-3xl font-extrabold md:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-(--color-muted)">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
