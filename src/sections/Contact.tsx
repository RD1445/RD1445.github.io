import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { DrawLine, GithubIcon, Kicker, LinkedinIcon, MaskLines, Stagger } from "../components/ui";
import { profile } from "../data";
import { ScrollReveal } from "../components/ScrollReveal";
import { rise } from "../lib/motion";

export function Contact() {
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: LinkedinIcon, label: "LinkedIn", href: profile.linkedin },
    { icon: GithubIcon, label: "GitHub", href: profile.github },
  ];
  return <section id="contact" className="bg-[#dde2df]"><div className="section-wrap">
    <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
      <div>
        <Kicker>Contact</Kicker>
        <MaskLines className="section-title mt-5" lines={["Let’s make", "something useful."]} />
        <ScrollReveal delay={0.1}><p className="section-copy mt-5 max-w-md">Have an interesting idea or opportunity? Let’s build something meaningful together.</p></ScrollReveal>
        <ScrollReveal delay={0.2}><p className="mt-8 flex items-center gap-2 text-sm text-(--color-muted)"><MapPin size={16}/>{profile.location}</p></ScrollReveal>
      </div>
      <Stagger className="relative" step={0.08}>
        <DrawLine position="top" className="bg-[#171212]/20" />
        {links.map(link=><motion.a key={link.label} variants={rise} href={link.href} target={link.href.startsWith("http")?"_blank":undefined} rel="noreferrer" className="group relative flex items-center justify-between gap-4 py-5 transition-colors hover:text-(--color-accent)"><DrawLine className="bg-[#171212]/20" /><span className="flex min-w-0 items-center gap-4 transition-transform duration-500 group-hover:translate-x-2"><link.icon size={19} className="shrink-0 text-(--color-accent)"/><span className="break-all">{link.label}</span></span><ArrowUpRight size={17} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"/></motion.a>)}
      </Stagger>
    </div>
    <ScrollReveal><footer className="relative mt-20 flex flex-wrap justify-between gap-3 pt-5 text-xs text-(--color-muted)"><DrawLine position="top" className="bg-[#171212]/20" /><span>© 2026 Raghul Deepan</span><span>Designed and built with care.</span></footer></ScrollReveal>
  </div></section>;
}
