"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Stats() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animation
      gsap.from(".stat-reveal", {
        scrollTrigger: {
          trigger: comp.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Number counter animation logic can be added here if needed,
      // but static renders are safer for SEO and simplicity right now.
    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={comp}
        className="py-16 bg-white/[0.015] border-y border-white/[0.04]"
      >
        <div className="max-w-7xl mx-auto px-9">
          <div className="grid grid-cols-2 md:grid-cols-4">
            <div className="stat-reveal text-center p-5 relative after:content-[''] after:absolute after:right-0 after:top-[15%] after:h-[70%] after:w-[0.5px] after:bg-white/[0.06] hidden md:block">
              <span className="font-display text-[clamp(40px,5vw,58px)] font-extrabold block leading-none mb-2 gt-indigo">
                5+
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray">
                Years Experience
              </span>
            </div>
            
             <div className="stat-reveal text-center p-5 relative md:after:content-[''] md:after:absolute md:after:right-0 md:after:top-[15%] md:after:h-[70%] md:after:w-[0.5px] md:after:bg-white/[0.06]">
              <span className="font-display text-[clamp(40px,5vw,58px)] font-extrabold block leading-none mb-2 gt-indigo">
                5+
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray md:hidden">
                Years Experience
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray hidden md:block">
                Projects Delivered
              </span>
            </div>

            <div className="stat-reveal text-center p-5 relative after:content-[''] after:absolute after:right-0 after:top-[15%] after:h-[70%] after:w-[0.5px] after:bg-white/[0.06]">
              <span className="font-display text-[clamp(40px,5vw,58px)] font-extrabold block leading-none mb-2 gt-indigo">
                15+
              </span>
               <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray md:hidden">
                Projects Delivered
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray hidden md:block">
                Specialists
              </span>
            </div>

            <div className="stat-reveal text-center p-5">
              <span className="font-display text-[clamp(40px,5vw,58px)] font-extrabold block leading-none mb-2 gt-indigo">
                100%
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] uppercase gt-gray">
                End-to-End Delivery
              </span>
            </div>
          </div>
        </div>
      </div>
      <hr className="divider" />
    </>
  );
}
