import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? "border-b border-white/10 bg-[#08090d]/80 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button onClick={() => go("home")} className="font-display text-lg font-extrabold" aria-label="Back to top">
          RD<span className="text-(--color-accent)">.</span>
        </button>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <button key={n} onClick={() => go(n.toLowerCase())}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === n.toLowerCase() ? "bg-white/10 text-white" : "text-(--color-muted) hover:text-white"}`}>
              {n}
            </button>
          ))}
        </nav>
        <a href={profile.resume} download className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm hover:bg-white/10 md:block">Resume</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col px-6 pb-4 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <button key={n} onClick={() => go(n.toLowerCase())} className="border-t border-white/5 py-3 text-left text-(--color-muted) hover:text-white">{n}</button>
          ))}
        </nav>
      )}
    </header>
  );
}
