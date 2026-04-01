"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Polyfill for smooth scrolling if needed, but modern CSS scroll-behavior: smooth works well
    // GSAP ScrollTrigger doesn't strictly need initialization code here unless using something like Lenis
  }, []);

  return null;
}
