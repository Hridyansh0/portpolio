import Reveal from "./Reveal";
import Chip from "./Chip";
import { skills } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-20 border-t border-border grid md:grid-cols-[1fr_1.3fr] gap-12"
    >
      <Reveal>
        <span className="font-mono text-xs uppercase tracking-widest text-faint">04 — About</span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3 leading-tight">
          BCA grad, now building at Deific Digital.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="text-muted leading-relaxed mb-8">
          I design and develop responsive websites and web apps in React and Next.js, and maintain
          back-end components in Java and Python. Day to day that means end-to-end ownership — UI,
          implementation, deployment — plus stepping into Premiere Pro or Photoshop whenever a client
          needs creative work alongside the build.
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
