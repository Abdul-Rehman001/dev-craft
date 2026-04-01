"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const testimonials = [
  {
    quote:
      "The speed of delivery and attention to technical debt was refreshing. DevCraft is our go-to for complex feature rollouts. They think like engineers, not just coders.",
    name: "Julian Wright",
    role: "CTO, Nexa Solutions",
    initials: "JW",
  },
  {
    quote:
      "Exceptional communication throughout the build. They bridged the gap between my vision and a functional MVP effortlessly. A small team that thinks like a global agency.",
    name: "Sarah Kovach",
    role: "Founder, Bloom.ai",
    initials: "SK",
  },
];

export default function Testimonials() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testi-reveal", {
        scrollTrigger: {
          trigger: comp.current,
          start: "top 75%",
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
    <section ref={comp} className="py-24">
      <div className="max-w-7xl mx-auto px-9">
        <div className="mb-[52px] testi-reveal">
          <span className="font-display text-[11px] font-bold tracking-[0.12em] uppercase inline-block mb-[14px] gt-label">
            ◈ Client Reviews
          </span>
          <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.025em] mb-2 gt-indigo">
            What Our Clients Say
          </h2>
          <div className="accent-bar"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-[52px]">
          {testimonials.map((t, i) => (
            <div key={i} className="glass p-[34px] testi-reveal">
              <span className="text-[52px] leading-[0.7] font-serif block mb-[14px] bg-gradient-to-br from-[#6366F1] to-[#A78BFA] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                &quot;
              </span>
              <p className="text-[15px] leading-[1.76] italic gt-gray">
                {t.quote}
              </p>
              <div className="h-[0.5px] bg-white/[0.06] my-[22px]"></div>
              <div className="flex items-center gap-[14px]">
                <div className="w-[44px] h-[44px] rounded-full bg-[#6366F1]/[0.12] border border-[#6366F1]/[0.22] flex items-center justify-center font-display font-extrabold text-[13px] text-[#A5B4FC] shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="font-display font-bold text-[14.5px] text-[#F1F0FF]">
                    {t.name}
                  </div>
                  <div className="text-[11px] font-bold tracking-[0.09em] uppercase mt-[3px] gt-gray">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
