"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Deep-dive into your goals, constraints, and users. We map the problem before writing a single line of code.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Architecture, wireframes, system design. Every decision aligned and documented before the build begins.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Iterative, test-driven development with weekly demos. You see real progress — not just status reports.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "Deployment, monitoring, documentation. We hand off a product that runs and a team that knows it inside out.",
  },
];

export default function Process() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-reveal", {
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
    <>
      <section id="process" ref={comp} className="py-24">
        <div className="max-w-7xl mx-auto px-9">
          <div className="text-center mb-[52px] process-reveal">
            <span className="font-display text-[11px] font-bold tracking-[0.12em] uppercase inline-block mb-[14px] gt-label">
              ◈ How We Work
            </span>
            <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.025em] mb-2 gt-indigo">
              Our Process
            </h2>
            <div className="accent-bar mx-auto mt-2.5"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 mt-[52px] relative before:hidden lg:before:block before:content-[''] before:absolute before:top-[26px] before:left-[12%] before:right-[12%] before:h-px before:bg-gradient-to-r before:from-[#6366F1]/40 before:to-[#A78BFA]/40 before:z-0">
            {steps.map((step, i) => (
              <div
                key={i}
                className="text-center px-5 z-[1] relative process-reveal"
              >
                <div className="w-[52px] h-[52px] rounded-full mx-auto mb-5 bg-[#1C1730] border border-[#6366F1]/[0.38] flex items-center justify-center font-display font-extrabold text-[15px] gt-label">
                  {step.num}
                </div>
                <h4 className="font-display text-[15.5px] font-bold mb-2 gt-indigo">
                  {step.title}
                </h4>
                <p className="text-[13.5px] leading-[1.62] gt-gray">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <hr className="divider mx-9" />
    </>
  );
}
