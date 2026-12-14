"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 350);
    return () => window.clearTimeout(id);
  }, []);

  useGSAP(
    () => {
      if (!ready || pathname === "/") return;
      const scope = root.current;
      if (!scope) return;
      let mm: gsap.MatchMedia | undefined;
      let frame = 0;
      const start = () => {
        mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.from(scope.querySelectorAll(".page-enter"), {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });
          scope.querySelectorAll<HTMLElement>("main img, img").forEach((image) => {
            if (image.closest("header, footer, .country-ribbon")) return;
          });
          gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("img")).forEach((image) => {
            if (image.closest("header") || image.closest(".country-ribbon") || image.closest("footer")) return;
            const frame = image.parentElement;
            if (!frame || frame.clientHeight < 80) return;
            gsap.fromTo(
              image,
              { scale: 1.08 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 95%",
                  end: "bottom 30%",
                  scrub: 0.5,
                },
              },
            );
          });
          gsap.from(scope.querySelectorAll(".country-banner"), {
            y: 24,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.03,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });
          ScrollTrigger.batch(scope.querySelectorAll(".rise"), {
            start: "top 90%",
            once: true,
            onEnter: (batch) => {
              gsap.from(batch, {
                y: 22,
                autoAlpha: 0,
                duration: 0.55,
                stagger: 0.06,
                ease: "power2.out",
                overwrite: true,
                clearProps: "transform,opacity,visibility",
              });
            },
          });
        });
      };
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(start);
      });
      return () => {
        cancelAnimationFrame(frame);
        mm?.revert();
      };
    },
    { scope: root, dependencies: [pathname, ready], revertOnUpdate: true },
  );

  return <div ref={root}>{children}</div>;
}
