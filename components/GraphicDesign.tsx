import Image from "next/image";
import Reveal from "./Reveal";
import { posters } from "@/lib/data";

export default function GraphicDesign() {
  return (
    <section id="design" className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
      <Reveal>
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-faint">02 — Graphic design</span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3">Campaign posters, Photoshop</h2>
          <p className="max-w-lg text-sm text-faint mt-4">
            Social and print creative for restaurant, agency and campaign clients — designed in Photoshop and Illustrator.
          </p>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {posters.map((p, i) => (
          <Reveal key={p.file} delay={(i % 3) * 0.08}>
            <div className="rounded-2xl border border-border overflow-hidden group bg-card">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={`/images/${p.file}`}
                  alt={`${p.client} — ${p.note}`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="px-5 py-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{p.client}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-faint">{p.cat}</span>
                </div>
                <p className="text-xs text-faint leading-relaxed">{p.note}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
