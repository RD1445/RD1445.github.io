import type { Variants } from "motion/react";

/** Shared easing: fast start, long soft landing. Used everywhere so motion feels like one system. */
export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Parent that staggers its children. Children opt in by using `rise` / `pop` / `maskUp` variants. */
export const stagger = (step = 0.06, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Fade and rise. Text blocks, list rows. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

/** Small fade and scale. Chips, badges. */
export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 6 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, ease } },
};

/** Slides up from behind a clipped line. Headlines. */
export const maskUp: Variants = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease } },
};

/** Press feedback shared by buttons and links. */
export const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: "spring", stiffness: 420, damping: 26 },
} as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth scroll to a section, or jump instantly for visitors who asked for reduced motion. */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
