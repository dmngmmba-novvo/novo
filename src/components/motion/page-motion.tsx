"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    window.scrollTo(0, 0);
  }, [pathname]);

  useGSAP(
    () => {
      if (pathname === "/") return;
      const scope = root.current;
      if (!scope) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const enters = scope.querySelectorAll(".page-enter");
        if (enters.length) {
          gsap.fromTo(
            enters,
            { y: 10, opacity: 0.94 },
            {
              y: 0,
              opacity: 1,
              duration: 0.24,
              stagger: 0.03,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
          );
        }

        ScrollTrigger.batch(scope.querySelectorAll(".rise"), {
          start: "top 92%",
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 12, opacity: 0.92 },
              {
                y: 0,
                opacity: 1,
                duration: 0.28,
                stagger: 0.03,
                ease: "power2.out",
                overwrite: true,
                clearProps: "transform,opacity",
              },
            );
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div key={pathname} ref={root}>
      {children}
    </div>
  );
}
