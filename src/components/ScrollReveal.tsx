import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** A short, one-time entrance for section content; reduced-motion visitors get static content. */
export function ScrollReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-48px" }} transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
