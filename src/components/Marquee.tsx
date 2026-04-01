"use client";

import { useRef } from "react";

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Tailwind",
  "Kubernetes",
  "Supabase",
];

export default function Marquee() {
  // Duplicate for seamless scroll
  const items = [...techStack, ...techStack, ...techStack];

  return (
    <div className="py-[18px] overflow-hidden bg-white/[0.018] border-y border-white/[0.045]">
      <div
        className="flex w-max items-center"
        style={{ animation: "marquee 40s linear infinite" }}
      >
        {items.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display text-[11.5px] font-bold tracking-[0.14em] uppercase px-6 whitespace-nowrap bg-gradient-to-br from-[#9896AA] to-[#5A5870] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
              {item}
            </span>
            <span className="text-[#6366F1] text-[14px] opacity-70">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
