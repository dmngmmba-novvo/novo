"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { armSafety, playScrollMotion } from "@/components/motion/engine";

gsap.registerPlugin(useGSAP);

export function ChromeMotion() {
  useGSAP(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const stopScroll = playScrollMotion(footer);
      const stopSafety = armSafety(footer);
      return () => {
        stopScroll();
        stopSafety();
      };
    });

    return () => motion.revert();
  }, []);

  return null;
}
