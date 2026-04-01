"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";

export default function CTA() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-reveal", {
        scrollTrigger: {
          trigger: comp.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="contact" ref={comp} className="pb-24 px-4 md:px-9">
        <div className="max-w-7xl mx-auto glass rounded-[32px] relative overflow-hidden py-[52px] px-6 md:py-20 md:px-[56px] text-center cta-reveal">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.2) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 15% 100%, rgba(167,139,250,0.09) 0%, transparent 60%)",
            }}
          ></div>

          <div className="relative z-[1]">
            <span className="font-display text-[11px] font-bold tracking-[0.12em] uppercase inline-block mb-[18px] gt-label">
              ◈ Let&apos;s Build Together
            </span>
            <h2 className="font-display text-[clamp(34px,5vw,62px)] font-extrabold tracking-[-0.03em] leading-[0.98] mb-[18px]">
              <span className="gt-hero block">Ready to bring</span>
              <span className="gt-hero block">your idea to life?</span>
            </h2>
            <p className="text-[16.5px] max-w-[440px] mx-auto mb-[36px] leading-[1.65] gt-gray">
              Tell us about your project and we&apos;ll get back within 24
              hours.
            </p>

            <div className="flex gap-3 justify-center flex-wrap">
              <Link
                href="mailto:hello@devcraft.studio"
                className="inline-flex items-center gap-2 bg-[#6366F1] hover:bg-[#818CF8] text-white px-[34px] py-[15px] rounded-xl font-display font-bold text-[15px] tracking-[0.01em] transition-all shadow-[0_0_0_1px_rgba(99,102,241,0.3),_0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_0_1px_rgba(129,140,248,0.4),_0_6px_28px_rgba(99,102,241,0.35)] hover:-translate-y-px"
              >
                Start a Conversation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#work"
                className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-[#6366F1]/[0.08] text-[#C4C2D4] hover:text-[#F1F0FF] px-[34px] py-[15px] rounded-xl font-display font-semibold text-[15px] border border-white/[0.11] hover:border-[#6366F1]/[0.38] backdrop-blur-md transition-all"
              >
                View Our Work
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 mt-[32px] text-[12.5px] font-bold tracking-[0.06em] text-[#A5B4FC]">
              <div
                className="w-[7px] h-[7px] rounded-full bg-[#6366F1] shrink-0"
                style={{ animation: "pulseDot 2s ease-in-out infinite" }}
              ></div>
              Currently Accepting Projects
            </div>
          </div>
        </div>
      </section>
      <hr className="divider" />
    </>
  );
}
