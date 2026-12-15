"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-count]"), { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
        intro
          .fromTo(".hero-kicker", { y: 8, opacity: 0.9 }, { y: 0, opacity: 1, duration: 0.24 }, 0)
          .fromTo(".hero-title", { y: 12, opacity: 0.92 }, { y: 0, opacity: 1, duration: 0.3 }, 0.03)
          .fromTo(".hero-copy", { y: 8, opacity: 0.92 }, { y: 0, opacity: 1, duration: 0.24 }, 0.06)
          .fromTo(".hero-actions", { y: 6, opacity: 0.94 }, { y: 0, opacity: 1, duration: 0.2 }, 0.1)
          .fromTo(".hero-stat", { y: 6, opacity: 0.94 }, { y: 0, opacity: 1, duration: 0.2, stagger: 0.03 }, 0.12)
          .fromTo(".hero-photo", { opacity: 0.94, scale: 1.015 }, { opacity: 1, scale: 1, duration: 0.32 }, 0.05)
          .fromTo(".hero-float", { y: 8, opacity: 0.94 }, { y: 0, opacity: 1, duration: 0.24, stagger: 0.05 }, 0.14);

        gsap.to(".hero-float", {
          y: -5,
          duration: 2.8,
          yoyo: true,
          repeat: -1,
          stagger: 0.4,
          ease: "sine.inOut",
          delay: 0.45,
        });

        scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const finalText = el.dataset.final ?? el.textContent ?? "";
          const counter = { n: 0 };
          gsap.to(counter, {
            n: end,
            duration: 1,
            delay: 0.15,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(counter.n).toLocaleString("en-IN")}${suffix}`;
            },
            onComplete: () => {
              el.textContent = finalText;
            },
          });
        });

        const hoverCleanups: Array<() => void> = [];
        scope.querySelectorAll<HTMLElement>(".lift").forEach((item) => {
          const enter = () => gsap.to(item, { y: -4, duration: 0.18, ease: "power2.out" });
          const leave = () => gsap.to(item, { y: 0, duration: 0.18, ease: "power2.out" });
          item.addEventListener("mouseenter", enter);
          item.addEventListener("mouseleave", leave);
          hoverCleanups.push(() => {
            item.removeEventListener("mouseenter", enter);
            item.removeEventListener("mouseleave", leave);
          });
        });

        ScrollTrigger.batch(scope.querySelectorAll(".rise"), {
          start: "top 92%",
          once: true,
          interval: 0.05,
          batchMax: 8,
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

        const line = scope.querySelector(".journey-progress");
        const journey = scope.querySelector(".journey-track");
        if (line && journey) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: journey,
                start: "top 75%",
                end: "bottom 45%",
                scrub: 0.35,
              },
            },
          );
        }

        return () => {
          hoverCleanups.forEach((cleanup) => cleanup());
        };
      });

      return () => {
        mm.revert();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (scope.contains(trigger.trigger as Node | null) || scope.contains(trigger.pin as Node | null)) {
            trigger.kill(true);
          }
        });
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
