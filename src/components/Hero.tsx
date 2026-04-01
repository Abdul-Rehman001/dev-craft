"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";

export default function Hero() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const t1 = gsap.timeline();

      t1.fromTo(
        ".fade-up",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.1,
        }
      );
    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={comp}
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20 bg-[#08060F]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 12% 3%, rgba(99,102,241,0.17) 0%, transparent 64%), radial-gradient(ellipse 56% 46% at 88% 88%, rgba(167,139,250,0.11) 0%, transparent 60%), radial-gradient(ellipse 36% 36% at 58% 44%, rgba(124,58,237,0.055) 0%, transparent 55%)",
        }}
      ></div>

      <div
        className="absolute w-[560px] h-[560px] rounded-full -top-[140px] -left-[140px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 68%)",
          animation: "orbFloat 13s ease-in-out infinite",
        }}
      ></div>
      <div
        className="absolute w-[440px] h-[440px] rounded-full -bottom-[100px] -right-[100px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 68%)",
          animation: "orbFloat 16s ease-in-out infinite reverse",
        }}
      ></div>
      <div
        className="absolute w-[300px] h-[300px] rounded-full top-[40%] left-[60%] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 68%)",
          animation: "orbFloat 20s ease-in-out infinite",
        }}
      ></div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(129,140,248,0.55) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          animation: "gridPulse 7s ease-in-out infinite",
        }}
      ></div>

      <div className="relative z-[1] text-center max-w-[860px] px-6 flex flex-col items-center">
        <div className="fade-up inline-flex items-center gap-2.5 bg-[#6366F1]/[0.07] border border-[#6366F1]/[0.22] rounded-full py-[7px] px-[18px] mb-8 backdrop-blur-md">
          <div
            className="w-[7px] h-[7px] rounded-full bg-[#6366F1] shrink-0"
            style={{ animation: "pulseDot 2s ease-in-out infinite" }}
          ></div>
          <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#A5B4FC]">
            Full-Stack · DevOps · Web
          </span>
        </div>

        <h1 className="fade-up font-display text-[clamp(48px,7.5vw,86px)] font-extrabold tracking-[-0.032em] leading-[0.94] mb-[26px]">
          <span className="text-[#F1F0FF] block">We Build</span>
          <span className="block">
            <span className="text-[#F1F0FF] pr-3">Digital</span>
            <span className="font-cursive italic font-medium gt-purple">Products</span>
          </span>
          <span className="block mt-2">
            <span className="text-[#F1F0FF] pr-3">That Actually</span>
            <span className="font-cursive italic font-medium gt-purple">Work.</span>
          </span>
        </h1>

        <p className="fade-up text-[17.5px] text-[#7A7894] max-w-[520px] mx-auto mb-10 leading-[1.72]">
          A boutique team of developers turning complex ideas into clean,
          high-performance, scalable software solutions.
        </p>

        <div className="fade-up flex gap-3 justify-center flex-wrap">
          <Link
            href="#work"
            className="inline-flex items-center gap-2 bg-[#6366F1] hover:bg-[#818CF8] text-white px-[26px] py-[13px] rounded-xl font-display font-bold text-[14px] tracking-[0.01em] transition-all shadow-[0_0_0_1px_rgba(99,102,241,0.3),_0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_0_1px_rgba(129,140,248,0.4),_0_6px_28px_rgba(99,102,241,0.35)] hover:-translate-y-px"
          >
            View Our Work <ArrowRight className="w-[18px] h-[18px]" />
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-[#6366F1]/[0.08] text-[#C4C2D4] hover:text-[#F1F0FF] px-[26px] py-[13px] rounded-xl font-display font-semibold text-[14px] border border-white/[0.11] hover:border-[#6366F1]/[0.38] backdrop-blur-md transition-all"
          >
            See Services
          </Link>
        </div>

        <div className="fade-up mt-[60px] flex flex-col items-center gap-2">
          <div className="w-px h-[44px] bg-gradient-to-b from-[#6366F1]/70 to-transparent"></div>
          <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#3D3A52]">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
