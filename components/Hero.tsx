"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { heroVideo } from "@/lib/data";

const orbitIcons = [
  { label: "React", color: "#61DAFB" },
  { label: "Next.js", color: "#F5F3EE" },
  { label: "Node", color: "#5FA04E" },
  { label: "Ps", color: "#31A8FF" },
  { label: "Pre", color: "#9999FF" },
  { label: "JS", color: "#F0DB4F" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden grain" style={{ overflowX: "clip" }}>
      <div className="px-6 md:px-10 mt-14 md:mt-10 overflow-hidden relative z-10">
        <Reveal delay={0.1} y={40}>
          <h1
            className="font-display font-black uppercase tracking-tight leading-[0.9]"
            style={{ fontSize: "clamp(2.6rem, 11vw, 7.5rem)" }}
          >
            Hi, I&apos;m
            <br />
            <span className="text-orange">Hridyansh</span>
          </h1>
        </Reveal>
      </div>

      <div className="relative flex-1 flex items-center justify-center py-10 min-h-[420px]">
        <motion.div
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute w-[300px] h-[300px] md:w-[420px] md:h-[420px] rounded-full"
          style={{ background: "radial-gradient(circle, #FF5A1F33, transparent 70%)", filter: "blur(10px)" }}
        />

        <Reveal delay={0.6} y={30}>
          <div className="relative w-[240px] sm:w-[300px] md:w-[340px] aspect-[9/16] rounded-3xl border border-borderStrong overflow-hidden bg-black">
            <video
              src={`/videos/${heroVideo}`}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        {orbitIcons.map((s, i) => {
          const angle = (i / orbitIcons.length) * Math.PI * 2;
          const radius = 210;
          return (
            <motion.div
              key={s.label}
              className="hidden md:flex absolute items-center justify-center px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-card border border-borderStrong"
              style={{ color: s.color }}
              animate={{
                x: [Math.cos(angle) * radius, Math.cos(angle + Math.PI * 2) * radius],
                y: [Math.sin(angle) * radius * 0.6, Math.sin(angle + Math.PI * 2) * radius * 0.6],
              }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              {s.label}
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-between items-end px-6 md:px-10 pb-8 md:pb-10 relative z-20 gap-4">
        <Reveal delay={0.35} y={20} className="max-w-[220px] md:max-w-[280px]">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.1rem)" }}
          >
            A creative developer building sites, campaigns and edits for real clients out of Kanpur
          </p>
        </Reveal>
        <Reveal delay={0.5} y={20}>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 md:px-8 md:py-3.5 font-medium text-xs md:text-sm uppercase tracking-widest bg-orange text-base"
          >
            Contact me <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 text-faint z-20"
      >
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}
