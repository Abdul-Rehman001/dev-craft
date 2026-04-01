"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { Zap, Smartphone, Wrench, ShoppingCart, Sparkles, RefreshCw, ArrowRight } from "lucide-react";
import gsap from "gsap";

const services = [
  {
    icon: Zap,
    title: "Web Development",
    desc: "Architecting high-performance web apps using modern frameworks and edge-first infrastructure. MVPs to enterprise platforms.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Crafting native-feel web and mobile experiences. SaaS platforms, dashboards, internal tools — built to scale from day one.",
  },
  {
    icon: Wrench,
    title: "DevOps & Cloud",
    desc: "Automated CI/CD, Docker/Kubernetes orchestration, and AWS/GCP infrastructure. Deployments that are reliable and repeatable.",
  },
  {
    icon: ShoppingCart,
    title: "eCommerce",
    desc: "Custom storefronts, Shopify builds, and full revamps. Performance-optimized, conversion-focused, built for growth.",
  },
  {
    icon: Sparkles,
    title: "Portfolio & Branding",
    desc: "Developer portfolios, creative agencies, personal brands. We make people look as good online as they are in real life.",
  },
  {
    icon: RefreshCw,
    title: "Revamp & Optimization",
    desc: "Redesign, performance tuning, and SEO improvement for existing products. Your platform, dramatically better.",
  },
];

export default function Services() {
  const comp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".svc-reveal", {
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
    <section id="services" ref={comp} className="py-24">
      <div className="max-w-7xl mx-auto px-9">
        <div className="mb-[52px] svc-reveal">
          <span className="font-display text-[11px] font-bold tracking-[0.12em] uppercase inline-block mb-[14px] gt-label">
            ◈ What We Do
          </span>
          <h2 className="font-display text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.025em] mb-2 gt-indigo">
            Core Competencies
          </h2>
          <div className="accent-bar"></div>
          <p className="mt-[14px] text-[15.5px] gt-gray">
            End-to-end digital product development — from architecture to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <div
              key={i}
              className="glass svc-reveal relative overflow-hidden py-[34px] px-[30px] group"
            >
              <div className="absolute top-0 left-0 w-[2.5px] h-0 bg-gradient-to-b from-[#6366F1] to-[#A78BFA] transition-all duration-500 ease-out group-hover:h-full"></div>
              
              <div className="w-[50px] h-[50px] rounded-xl bg-[#6366F1]/[0.09] border border-[#6366F1]/[0.18] flex items-center justify-center mb-[22px] text-[#A5B4FC]">
                <svc.icon className="w-5 h-5" />
              </div>
              
              <h3 className="font-display text-[18px] font-bold mb-[11px] gt-indigo">
                {svc.title}
              </h3>
              
              <p className="text-[14.5px] leading-[1.68] gt-gray">
                {svc.desc}
              </p>
              
              <Link
                href="#"
                className="inline-flex items-center gap-[5px] text-[13px] font-bold mt-[18px] text-[#818CF8] hover:gap-[9px] transition-all no-underline"
              >
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
