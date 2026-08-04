import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Chip from "./Chip";
import { webProjects } from "@/lib/data";

export default function WebProjects() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
      <Reveal>
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-faint">01 — Web development</span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3">Shipped in React</h2>
          </div>
          <p className="max-w-sm text-sm text-faint">
            Live client and agency sites — built end to end with React JS and Next JS, from layout to deployment.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {webProjects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-2xl p-6 border border-border hover:border-borderStrong transition-colors bg-card"
            >
              <div className="flex items-center justify-between mb-8">
                <Chip>{p.tag}</Chip>
                <ArrowUpRight size={16} className="text-faint group-hover:text-ink transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-1">{p.name}</h3>
              <p className="font-mono text-xs mb-4 text-orange">{p.url}</p>
              <p className="text-sm text-faint leading-relaxed">{p.desc}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
