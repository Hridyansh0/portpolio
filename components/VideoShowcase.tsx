"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import { videos } from "@/lib/data";

function VideoTile({ file, title, desc }: { file: string; title: string; desc: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-card">
      <div className="aspect-video relative bg-black">
        <video
          ref={ref}
          src={`/videos/${file}`}
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          onMouseEnter={() => ref.current?.play()}
          onMouseLeave={() => {
            ref.current?.pause();
            if (ref.current) ref.current.currentTime = 0;
          }}
          controls
        />
      </div>
      <div className="px-5 py-4">
        <span className="font-medium text-sm">{title}</span>
        <p className="text-xs text-faint mt-1">{desc}</p>
      </div>
    </div>
  );
}

export default function VideoShowcase() {
  return (
    <section id="motion" className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
      <Reveal>
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-faint">03 — Video editing</span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3">Cut in Premiere Pro</h2>
          </div>
          <p className="max-w-sm text-sm text-faint">
            Hover a tile to preview, or hit play — cinematic food and social edits, graded and cut for real clients.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-5">
        {videos.map((v, i) => (
          <Reveal key={v.file} delay={i * 0.1}>
            <VideoTile {...v} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
