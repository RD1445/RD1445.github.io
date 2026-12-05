import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data";
import { ease, scrollToId } from "../lib/motion";

export function Nav() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", on); io.disconnect(); };
  }, []);
  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };
  return (
    <motion.header initial={{ y: "-100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${scrolled || open ? "border-b border-white/10 bg-[#08090d]/80 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <motion.button whileTap={{ scale: 0.94 }} onClick={() => go("home")} className="font-display text-lg font-extrabold" aria-label="Back to top">
          RD<span className="text-(--color-accent)">.</span>
        </motion.button>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((n) => {
            const isActive = active === n.toLowerCase();
            return (
              <motion.button key={n} whileTap={{ scale: 0.95 }} onClick={() => go(n.toLowerCase())}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${isActive ? "text-white" : "text-(--color-muted) hover:text-white"}`}>
                {/* One shared pill glides between sections as the active link changes. */}
                {isActive && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{n}</span>
              </motion.button>
            );
          })}
        </nav>
        <motion.a whileHover={{ y: -1 }} whileTap={{ scale: 0.95 }} href={profile.resume} download className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm transition-colors hover:bg-white/10 md:block">Resume</motion.a>
        <motion.button whileTap={{ scale: 0.9 }} className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "menu"} className="block" initial={{ rotate: -80, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 80, opacity: 0 }} transition={{ duration: 0.15 }}>
              {open ? <X /> : <Menu />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav key="mobile" className="overflow-hidden md:hidden" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
            <motion.div className="flex flex-col px-6 pb-4" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}>
              {nav.map((n) => (
                <motion.button key={n} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.3, ease } } }}
                  onClick={() => go(n.toLowerCase())} className="border-t border-white/5 py-3 text-left text-(--color-muted) hover:text-white">{n}</motion.button>
              ))}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Reading progress. Hidden for reduced motion. */}
      {!reduce && <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-sky-400 via-violet-500 to-cyan-400" />}
    </motion.header>
  );
}
