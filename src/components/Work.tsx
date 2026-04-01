"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";

export default function Work() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-reveal", {
        scrollTrigger: {
          trigger: comp.current,
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <hr className="divider mx-9" />
      <section id="work" ref={comp} className="py-24">
        <div className="max-w-7xl mx-auto px-9">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-[52px] bento-reveal">
            <div>
              <span className="font-display text-[11px] font-bold tracking-[0.12em] uppercase inline-block mb-[14px] gt-label">
                ◈ Selected Work
              </span>
              <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.025em] mb-2 gt-indigo">
                Projects We&apos;ve Shipped
              </h2>
              <div className="accent-bar"></div>
              <p className="mt-[14px] text-[15px] gt-gray">
                A curated collection nurtured from concept to launch.
              </p>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-[5px] text-[13px] font-bold mt-6 md:mt-0 text-[#818CF8] hover:gap-[9px] transition-all no-underline whitespace-nowrap"
            >
              All Projects <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-[14px] md:grid-rows-[340px_280px]">
            {/* Bento 1: Large Span */}
            <div className="bento-reveal relative overflow-hidden rounded-2xl border border-white/[0.055] border-t-white/[0.11] bg-[#130F20] group cursor-pointer h-[260px] md:h-auto md:col-span-8 md:row-span-1 hover:border-[#6366F1]/[0.38] hover:shadow-[0_0_36px_rgba(99,102,241,0.07)] transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-[#08060F]/95 via-[#08060F]/35 to-transparent z-[1] pointer-events-none"></div>
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{
                  background:
                    "linear-gradient(135deg, #0a0818 0%, #150e40 45%, #0a1228 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.13]">
                  <div className="w-[280px] h-[280px] rounded-full border border-[#6366F1]/60 flex items-center justify-center">
                    <div className="w-[180px] h-[180px] rounded-full border border-[#A78BFA]/40 flex items-center justify-center">
                      <div className="w-[80px] h-[80px] rounded-full bg-[#6366F1]/35"></div>
                    </div>
                  </div>
                </div>
              </div>
              <button className="absolute top-[18px] right-[18px] z-[3] bg-gradient-to-br from-[#6366F1] to-[#7C3AED] text-white px-3.5 py-[7px] rounded-lg font-display text-[11px] font-bold flex items-center gap-[5px] opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 border-none cursor-pointer">
                View Project <ArrowUpRight className="w-3 h-3" />
              </button>
              <div className="absolute bottom-0 left-0 p-[24px_26px] z-[2] w-full">
                <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-[#A5B4FC] mb-[5px]">
                  FinTech · SaaS
                </span>
                <div className="font-display text-[20px] font-bold mb-[9px] bg-gradient-to-br from-[#F1F0FF] to-[#C4C2D4] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                  NexaTrade Pro
                </div>
                <div className="flex gap-[5px] flex-wrap">
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Next.js
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    AWS Lambda
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    PostgreSQL
                  </span>
                </div>
              </div>
            </div>

            {/* Bento 2: Small Span */}
            <div className="bento-reveal relative overflow-hidden rounded-2xl border border-white/[0.055] border-t-white/[0.11] bg-[#130F20] group cursor-pointer h-[260px] md:h-auto md:col-span-4 md:row-span-1 hover:border-[#6366F1]/[0.38] hover:shadow-[0_0_36px_rgba(99,102,241,0.07)] transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-[#08060F]/95 via-[#08060F]/35 to-transparent z-[1] pointer-events-none"></div>
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{
                  background:
                    "linear-gradient(135deg, #0a180e 0%, #0c2414 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.18]">
                  <div className="w-[110px] h-[190px] rounded-[22px] border border-[#A78BFA]/50 bg-[#6366F1]/[0.07]"></div>
                </div>
              </div>
              <button className="absolute top-[18px] right-[18px] z-[3] bg-gradient-to-br from-[#6366F1] to-[#7C3AED] text-white px-3.5 py-[7px] rounded-lg font-display text-[11px] font-bold flex items-center gap-[5px] opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 border-none cursor-pointer">
                View <ArrowUpRight className="w-3 h-3" />
              </button>
              <div className="absolute bottom-0 left-0 p-[24px_26px] z-[2] w-full">
                <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-[#A5B4FC] mb-[5px]">
                  Mobile App
                </span>
                <div className="font-display text-[20px] font-bold mb-[9px] bg-gradient-to-br from-[#F1F0FF] to-[#C4C2D4] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                  BiteStream
                </div>
                <div className="flex gap-[5px] flex-wrap">
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    React Native
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Node.js
                  </span>
                </div>
              </div>
            </div>

            {/* Bento 3: Small Span */}
            <div className="bento-reveal relative overflow-hidden rounded-2xl border border-white/[0.055] border-t-white/[0.11] bg-[#130F20] group cursor-pointer h-[260px] md:h-auto md:col-span-4 md:row-span-1 hover:border-[#6366F1]/[0.38] hover:shadow-[0_0_36px_rgba(99,102,241,0.07)] transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-[#08060F]/95 via-[#08060F]/35 to-transparent z-[1] pointer-events-none"></div>
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{
                  background:
                    "linear-gradient(135deg, #160a0a 0%, #240c0c 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.14] p-8">
                  <div className="grid grid-cols-5 gap-[7px]">
                    {[0.8, 0.4, 0.9, 0.5, 0.7, 0.3, 0.6, 1.0, 0.45, 0.85].map((opacity, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-[3px] bg-[#6366F1]/50"
                        style={{ opacity }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
              <button className="absolute top-[18px] right-[18px] z-[3] bg-gradient-to-br from-[#6366F1] to-[#7C3AED] text-white px-3.5 py-[7px] rounded-lg font-display text-[11px] font-bold flex items-center gap-[5px] opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 border-none cursor-pointer">
                View <ArrowUpRight className="w-3 h-3" />
              </button>
              <div className="absolute bottom-0 left-0 p-[24px_26px] z-[2] w-full">
                <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-[#A5B4FC] mb-[5px]">
                  Enterprise
                </span>
                <div className="font-display text-[20px] font-bold mb-[9px] bg-gradient-to-br from-[#F1F0FF] to-[#C4C2D4] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                  Loom ERP
                </div>
                <div className="flex gap-[5px] flex-wrap">
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Vue.js
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Docker
                  </span>
                </div>
              </div>
            </div>

            {/* Bento 4: Large Span */}
            <div className="bento-reveal relative overflow-hidden rounded-2xl border border-white/[0.055] border-t-white/[0.11] bg-[#130F20] group cursor-pointer h-[260px] md:h-auto md:col-span-8 md:row-span-1 hover:border-[#6366F1]/[0.38] hover:shadow-[0_0_36px_rgba(99,102,241,0.07)] transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-[#08060F]/95 via-[#08060F]/35 to-transparent z-[1] pointer-events-none"></div>
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{
                  background:
                    "linear-gradient(135deg, #080a18 0%, #0e1038 50%, #060816 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.12]">
                  <svg width="380" height="180" viewBox="0 0 380 180">
                    <path
                      d="M0 90 Q95 15 190 90 T380 90"
                      stroke="rgba(167,139,250,0.9)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <path
                      d="M0 120 Q95 45 190 120 T380 120"
                      stroke="rgba(99,102,241,0.7)"
                      strokeWidth="1"
                      fill="none"
                    />
                    <path
                      d="M0 60 Q95 140 190 60 T380 60"
                      stroke="rgba(124,58,237,0.5)"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
              <button className="absolute top-[18px] right-[18px] z-[3] bg-gradient-to-br from-[#6366F1] to-[#7C3AED] text-white px-3.5 py-[7px] rounded-lg font-display text-[11px] font-bold flex items-center gap-[5px] opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 border-none cursor-pointer">
                View Project <ArrowUpRight className="w-3 h-3" />
              </button>
              <div className="absolute bottom-0 left-0 p-[24px_26px] z-[2] w-full">
                <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-[#A5B4FC] mb-[5px]">
                  Web3 · DeFi
                </span>
                <div className="font-display text-[20px] font-bold mb-[9px] bg-gradient-to-br from-[#F1F0FF] to-[#C4C2D4] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                  VaultSwap Protocol
                </div>
                <div className="flex gap-[5px] flex-wrap">
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Next.js
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    Solidity
                  </span>
                  <span className="px-2 py-[3px] bg-white/[0.07] rounded text-[9.5px] font-bold tracking-[0.05em] uppercase border border-white/[0.08]">
                    AWS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
