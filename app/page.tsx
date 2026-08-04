import Hero from "@/components/Hero";
import WebProjects from "@/components/WebProjects";
import GraphicDesign from "@/components/GraphicDesign";
import VideoShowcase from "@/components/VideoShowcase";
import About from "@/components/About";

export default function Home() {
  return (
    <main>
      <Hero />
      <WebProjects />
      <GraphicDesign />
      <VideoShowcase />
      <About />
    </main>
  );
}
