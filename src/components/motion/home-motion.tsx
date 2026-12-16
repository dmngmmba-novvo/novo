"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { armSafety, playHomeIntro, playScrollMotion } from "@/components/motion/engine";

gsap.registerPlugin(useGSAP);

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        playHomeIntro(scope);
        const stopScroll = playScrollMotion(scope);
        const stopSafety = armSafety(scope);
        return () => {
          stopScroll();
          stopSafety();
        };
      });

      return () => motion.revert();
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
