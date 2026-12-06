import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data";
import { scrollToId } from "../lib/motion";

const activeTransition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

export function Nav() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-42% 0px -52% 0px" });
    nav.forEach((name) => { const section = document.getElementById(name.toLowerCase()); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const tap = reduceMotion ? undefined : { scale: 0.98 };

  return <motion.header initial={reduceMotion ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.32, ease: activeTransition.ease }} className="fixed inset-x-0 top-0 z-50 border-b border-[#171212]/10 bg-[#f2f3ee]/90 backdrop-blur-md">
    <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
      <motion.button whileTap={tap} onClick={() => go("home")} className="font-display text-xl font-bold tracking-tight" aria-label="Back to top">RD<span className="text-(--color-accent)">.</span></motion.button>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
        {nav.map((name) => <motion.button key={name} whileHover={reduceMotion ? undefined : { y: -1 }} whileTap={tap} onClick={() => go(name.toLowerCase())} aria-current={active === name.toLowerCase() ? "location" : undefined} className="nav-link relative px-3 py-2 text-sm">{name}{active === name.toLowerCase() && !reduceMotion && <motion.span layoutId="active-nav-line" className="absolute bottom-1 left-3 right-3 h-px bg-(--color-accent)" transition={activeTransition} />}{active === name.toLowerCase() && reduceMotion && <span className="absolute bottom-1 left-3 right-3 h-px bg-(--color-accent)" />}</motion.button>)}
      </nav>
      <a href={profile.resume} download="Raghul_Deepan_Resume.pdf" className="hidden border border-[#171212]/25 px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#171212] hover:text-white md:block">Resume</a>
      <motion.button whileTap={tap} className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</motion.button>
    </div>
    <AnimatePresence initial={false}>
      {open && <motion.nav key="mobile-menu" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: activeTransition.ease }} className="overflow-hidden border-t border-[#171212]/10 bg-(--color-canvas) px-6 pb-3 md:hidden" aria-label="Mobile">
        {nav.map((name, i) => <motion.button key={name} initial={reduceMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.04 * i + 0.05, ease: activeTransition.ease }} whileTap={tap} onClick={() => go(name.toLowerCase())} aria-current={active === name.toLowerCase() ? "location" : undefined} className="block min-h-11 w-full border-b border-[#171212]/10 py-3 text-left text-sm">{name}</motion.button>)}
        <a href={profile.resume} download className="block min-h-11 py-3 text-sm font-semibold text-(--color-accent)">Download resume</a>
      </motion.nav>}
    </AnimatePresence>
    {/* Reading progress: a brass hairline along the header. Hidden for reduced motion. */}
    {!reduceMotion && <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-(--color-brass)" />}
  </motion.header>;
}
