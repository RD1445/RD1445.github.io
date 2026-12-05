import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ease, maskUp, pop, rise, stagger } from "../lib/motion";

/** Scroll-triggered fade and rise. Plays once. Reduced-motion visitors get a plain fade (see MotionConfig in App). */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Staggers its children in once it scrolls into view. Children opt in with <StaggerItem> or a `pop` / `rise` variant. */
export function Stagger({ children, className = "", step = 0.05, delay = 0 }: { children: ReactNode; className?: string; step?: number; delay?: number }) {
  return (
    <motion.div className={className} variants={stagger(step, delay)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={rise}>{children}</motion.div>;
}

export function spotMove(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Eyebrow fades in, the title slides up out of a clipped line, then the sub-copy follows. */
export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <motion.div className="mb-12 max-w-2xl" variants={stagger(0.09)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      <motion.p variants={rise} className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-(--color-accent)">{eyebrow}</motion.p>
      <div className="-mb-2 overflow-hidden pb-2">
        <motion.h2 variants={maskUp} className="font-display text-4xl font-extrabold leading-tight md:text-5xl">{title}</motion.h2>
      </div>
      {sub && <motion.p variants={rise} className="mt-4 text-lg text-(--color-muted)">{sub}</motion.p>}
    </motion.div>
  );
}

/** Pops in when inside a <Stagger>; renders normally anywhere else. */
export function Badge({ children }: { children: ReactNode }) {
  return <motion.span variants={pop} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">{children}</motion.span>;
}

/** Counts up to numbers like "2,200+" or "97%" when scrolled into view. The final text is always exactly `value`. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d[\d,]*)(.*)$/);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const hasNumber = m !== null;
  const target = m ? Number(m[1].replace(/,/g, "")) : 0;
  const [n, setN] = useState(m && !reduce ? 0 : target);
  useEffect(() => {
    if (!hasNumber || reduce || !inView) return;
    const c = animate(0, target, { duration: 1.4, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [hasNumber, reduce, inView, target]);
  if (!m) return <span ref={ref}>{value}</span>;
  const shown = m[1].includes(",") ? n.toLocaleString("en-US") : String(n);
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{shown}{m[2]}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** Types through the roles. With reduced motion it simply lists them, with no typing or blinking. */
export function Typewriter({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const w = words[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % words.length); }
    }, !del && n === w.length ? 1400 : del ? 30 : 70);
    return () => clearTimeout(t);
  }, [n, del, i, words, reduce]);
  if (reduce) return <span>{words.join(" / ")}</span>;
  return <span aria-label={words[i]}>{words[i].slice(0, n)}<span className="caret text-(--color-accent)">|</span></span>;
}

export function GithubIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 5.9 18 6.2 18 6.2c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A11.500 11.500 0 0 0 23.500 12 11.500 11.500 0 0 0 12 .5z"/></svg>;
}
export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.4 20.4h-3.6v-5.6c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.100zM5.300 7.400a2.100 2.100 0 1 1 0-4.200 2.100 2.100 0 0 1 0 4.200zM7.100 20.400H3.600V9h3.600v11.400z"/></svg>;
}
