import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon, Reveal, SectionHead } from "../components/ui";
import { profile } from "../data";

export function Contact() {
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    {
      icon: Phone,
      label: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { icon: LinkedinIcon, label: "LinkedIn", href: profile.linkedin },
    { icon: GithubIcon, label: "GitHub", href: profile.github },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead
        eyebrow="Contact"
        title={
          <>
            Let's <span className="grad-text">collaborate.</span>
          </>
        }
        sub="Have an interesting idea or opportunity? Let's build something meaningful together."
      />

      <Reveal>
        <div className="mx-auto max-w-2xl space-y-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-sky-400/40 hover:bg-white/10"
            >
              <span className="rounded-lg bg-sky-500/15 p-2.5 text-(--color-accent)">
                <link.icon size={20} />
              </span>
              <span className="break-all">{link.label}</span>
            </a>
          ))}

          <p className="flex items-center gap-2 px-2 pt-2 text-(--color-muted)">
            <MapPin size={16} />
            {profile.location}
          </p>
        </div>
      </Reveal>

      <footer className="mt-20 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        © 2026 Raghul Deepan. Designed & built with care.
      </footer>
    </section>
  );
}