import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import type { Variants } from "motion/react";
import { ease, rise, stagger } from "../lib/motion";

/** Lines start well below their clip edge so nothing peeks out before the reveal. */
const lineUp: Variants = {
  hidden: { y: "130%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.85, ease } },
};

/**
 * A headline whose lines each slide up from behind a clipped edge.
 * mode "view": plays when scrolled into view. "mount": plays on load. "inherit": follows a parent's hidden/show variants.
 * `pad` extends the clip edge (without changing layout) so ascenders and descenders on tight line-heights aren't cut off.
 */
export function MaskLines({ lines, className = "", tag = "h2", mode = "view", delay = 0, pad = ["0.08em", "0.16em"] }: {
  lines: ReactNode[]; className?: string; tag?: "h1" | "h2"; mode?: "view" | "mount" | "inherit"; delay?: number; pad?: [string, string] | string[];
}) {
  const reduce = useReducedMotion();
  const Tag = tag === "h1" ? motion.h1 : motion.h2;
  const trigger =
    mode === "mount" ? { initial: reduce ? false : "hidden", animate: "show" }
    : mode === "view" ? { initial: reduce ? false : "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" } }
    : {};
  return (
    <Tag className={className} variants={stagger(0.09, delay)} {...trigger}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="sr-only"> </span>}
          <span className="block" style={{ clipPath: `inset(-${pad[0]} -0.2em -${pad[1]} -0.2em)` }}>
            <motion.span className="block" variants={lineUp}>{line}</motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}

/** A 1px rule that draws from the left when it scrolls into view. The parent must be `relative`. */
export function DrawLine({ position = "bottom", delay = 0, className = "bg-[#171212]/15" }: { position?: "top" | "bottom"; delay?: number; className?: string }) {
  return (
    <motion.span aria-hidden className={`pointer-events-none absolute inset-x-0 ${position === "top" ? "top-0" : "bottom-0"} h-px origin-left ${className}`}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.9, delay, ease }} />
  );
}

/** Small uppercase label. Its brass dash draws in first. */
export function Kicker({ children, className = "", dash = "bg-(--color-brass)" }: { children: ReactNode; className?: string; dash?: string }) {
  return (
    <motion.p className={`section-kicker flex items-center gap-3 ${className}`} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      <motion.span aria-hidden className={`h-px w-7 origin-left ${dash}`} variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, ease } } }} />
      {children}
    </motion.p>
  );
}

/** Staggers <Rise> children in when it scrolls into view. */
export function Stagger({ children, className = "", step = 0.07, delay = 0 }: { children: ReactNode; className?: string; step?: number; delay?: number }) {
  return (
    <motion.div className={className} variants={stagger(step, delay)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      {children}
    </motion.div>
  );
}

export function Rise({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={rise}>{children}</motion.div>;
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

export function GithubIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 5.9 18 6.2 18 6.2c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A11.500 11.500 0 0 0 23.500 12 11.500 11.500 0 0 0 12 .5z"/></svg>;
}
export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.4 20.4h-3.6v-5.6c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.100zM5.300 7.400a2.100 2.100 0 1 1 0-4.200 2.100 2.100 0 0 1 0 4.200zM7.100 20.400H3.600V9h3.600v11.400z"/></svg>;
}
