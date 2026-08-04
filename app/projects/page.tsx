import type { Metadata } from "next";
import WebProjects from "@/components/WebProjects";
import GraphicDesign from "@/components/GraphicDesign";
import VideoShowcase from "@/components/VideoShowcase";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects — Hridyansh Shukla",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-4">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-widest text-faint">All work</span>
          <h1 className="font-display font-black uppercase tracking-tight leading-[0.9] mt-3" style={{ fontSize: "clamp(2.4rem, 8vw, 5rem)" }}>
            Projects
          </h1>
        </Reveal>
      </section>
      <WebProjects />
      <GraphicDesign />
      <VideoShowcase />
    </main>
  );
}
