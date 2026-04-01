"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-100 transition-colors duration-300 py-4 ${
        scrolled
          ? "bg-[#08060F]/96 backdrop-blur-xl border-b border-white/5"
          : "bg-[#08060F]/82 backdrop-blur-xl border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-9">
        <div className="flex items-center justify-between">
          <Link href="#" className="flex items-center gap-2.5 no-underline">
            <div className="w-[34px] h-[34px] rounded-lg bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center font-display font-extrabold text-[13px] text-white shadow-[0_4px_14px_rgba(99,102,241,0.4)]">
              DC
            </div>
            <span className="font-display font-extrabold text-[17px] tracking-[-0.02em] gt-hero">
              DevCraft
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-9 list-none m-0 p-0">
            <li>
              <Link
                href="#work"
                className="text-[13.5px] font-medium text-[#7A7894] hover:text-[#F1F0FF] transition-colors tracking-[0.01em]"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-[13.5px] font-medium text-[#7A7894] hover:text-[#F1F0FF] transition-colors tracking-[0.01em]"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="#process"
                className="text-[13.5px] font-medium text-[#7A7894] hover:text-[#F1F0FF] transition-colors tracking-[0.01em]"
              >
                Process
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="text-[13.5px] font-medium text-[#7A7894] hover:text-[#F1F0FF] transition-colors tracking-[0.01em]"
              >
                Contact
              </Link>
            </li>
          </ul>

          <Link
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[#6366F1] hover:bg-[#818CF8] text-white px-5 py-2.5 rounded-lg font-display font-bold text-[13px] tracking-[0.01em] transition-all shadow-[0_0_0_1px_rgba(99,102,241,0.3),_0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_0_1px_rgba(129,140,248,0.4),_0_6px_28px_rgba(99,102,241,0.35)] hover:-translate-y-px"
          >
            Let&apos;s Talk <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
