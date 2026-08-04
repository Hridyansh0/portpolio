import type { Metadata } from "next";
import { Mail, Phone, MapPin, Github, Instagram, Linkedin, Download } from "lucide-react";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Hridyansh Shukla",
};

export default function ContactPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <Reveal>
        <span className="font-mono text-xs uppercase tracking-widest text-faint">05 — Contact</span>
        <h1 className="font-display font-semibold mt-4 leading-[0.95]" style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>
          Let&apos;s build the
          <br />
          <span className="text-orange">next one.</span>
        </h1>
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-5 mt-14">
        {[
          { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
          { icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
          { icon: MapPin, label: "Location", value: contact.location, href: undefined },
        ].map((c, i) => (
          <Reveal key={c.label} delay={i * 0.1}>
            <a
              href={c.href}
              className="block rounded-2xl p-6 border border-border hover:border-borderStrong transition-colors bg-card"
            >
              <c.icon size={18} className="text-orange mb-4" />
              <div className="font-mono text-[11px] uppercase tracking-widest text-faint mb-1">{c.label}</div>
              <div className="text-sm">{c.value}</div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#" className="p-3 rounded-full border border-border hover:border-borderStrong transition-colors" aria-label="Github">
            <Github size={16} />
          </a>
          <a href="#" className="p-3 rounded-full border border-border hover:border-borderStrong transition-colors" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="#" className="p-3 rounded-full border border-border hover:border-borderStrong transition-colors" aria-label="Instagram">
            <Instagram size={16} />
          </a>
          <a
            href="/resume.pdf"
            className="ml-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-faint px-4 py-3 rounded-full border border-border hover:border-borderStrong transition-colors"
          >
            <Download size={14} /> Resume
          </a>
        </div>
      </Reveal>
    </main>
  );
}
