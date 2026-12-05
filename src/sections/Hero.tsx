import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon, Typewriter } from "../components/ui";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" style={{ animation: "float 9s ease-in-out infinite" }} />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]" style={{ animation: "float 11s ease-in-out infinite" }} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> B.Tech ECE · VIT Chennai
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl">
            Building <span className="grad-text">Intelligent Systems.</span> Engineering Real-World Solutions.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-5 font-mono text-lg text-(--color-accent) md:text-xl">
            Hi, I'm {profile.name} — <Typewriter words={profile.roles} />
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 max-w-xl text-lg leading-relaxed text-(--color-muted)">
            I build RAG systems, machine learning models and backend services, from predictive maintenance platforms to computer vision and reinforcement learning.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-[0_0_30px_-5px_rgba(56,189,248,.6)] transition hover:scale-[1.03]">
              Explore My Work <ArrowDown size={18} />
            </button>
            <a href={profile.resume} download="Raghul_Deepan_Resume.pdf" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:bg-white/10">
              <Download size={18} /> Download Resume
            </a>
            <div className="flex gap-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="glass rounded-full p-3 transition hover:text-(--color-accent)"><GithubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="glass rounded-full p-3 transition hover:text-(--color-accent)"><LinkedinIcon /></a>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-sky-500/50 via-violet-500/30 to-transparent blur-xl" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-2">
            <img src="/img/raghul.png" alt="Raghul Deepan standing beside a Royal Enfield motorcycle" width={1080} height={916}
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover" style={{ objectPosition: "55% 30%" }} fetchPriority="high" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
