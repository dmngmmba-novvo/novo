"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 350);
    return () => window.clearTimeout(id);
  }, []);

  useGSAP(
    () => {
      if (!ready) return;
      const scope = root.current;
      if (!scope) return;

      let mm: gsap.MatchMedia | undefined;
      let frame = 0;
      let cancelled = false;

      const setup = () => {
      if (cancelled) return;
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-count]"), { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const title = scope.querySelector<HTMLElement>(".hero-title");
        let split: SplitText | undefined;
        if (title) {
          split = SplitText.create(title, {
            type: "words",
            mask: "words",
            aria: "auto",
          });
        }

        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.from(".hero-kicker", { y: 16, autoAlpha: 0, duration: 0.5 });
        if (split) {
          intro.from(
            split.words,
            { yPercent: 110, duration: 0.8, stagger: 0.035 },
            "-=0.2",
          );
        }
        intro
          .from(".hero-copy", { y: 18, autoAlpha: 0, duration: 0.55 }, "-=0.45")
          .from(".hero-actions", { y: 14, autoAlpha: 0, duration: 0.45 }, "-=0.3")
          .from(".hero-stat", { y: 16, autoAlpha: 0, duration: 0.45, stagger: 0.08 }, "-=0.2")
          .from(".hero-photo", { scale: 1.06, autoAlpha: 0, duration: 0.9 }, 0.15)
          .from(".hero-float", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, "-=0.45");

        gsap.to(".hero-float", {
          y: -8,
          duration: 2.6,
          yoyo: true,
          repeat: -1,
          stagger: 0.35,
          ease: "sine.inOut",
        });

        scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const finalText = el.dataset.final ?? el.textContent ?? "";
          const counter = { n: 0 };
          gsap.to(counter, {
            n: end,
            duration: 1.5,
            delay: 0.45,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(counter.n).toLocaleString("en-IN")}${suffix}`;
            },
            onComplete: () => {
              el.textContent = finalText;
            },
          });
        });

        gsap.to(".hero-photo-img", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-photo",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        scope.querySelectorAll<HTMLElement>(".motion-photo").forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1.14, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement ?? image,
                start: "top 95%",
                end: "bottom 20%",
                scrub: 0.6,
              },
            },
          );
        });

        scope.querySelectorAll<HTMLElement>(".dest-tile").forEach((tile, index) => {
          gsap.from(tile, {
            clipPath: "inset(12% 12% 12% 12%)",
            autoAlpha: 0,
            duration: 0.9,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: tile, start: "top 88%", once: true },
          });
        });

        const hoverCleanupsEarly: Array<() => void> = [];
        scope.querySelectorAll<HTMLElement>(".lift").forEach((item) => {
          const enter = () => gsap.to(item, { y: -6, duration: 0.28, ease: "power2.out" });
          const leave = () => gsap.to(item, { y: 0, duration: 0.28, ease: "power2.out" });
          item.addEventListener("mouseenter", enter);
          item.addEventListener("mouseleave", leave);
          hoverCleanupsEarly.push(() => {
            item.removeEventListener("mouseenter", enter);
            item.removeEventListener("mouseleave", leave);
          });
        });

        const hoverCleanups: Array<() => void> = [];
        scope.querySelectorAll<HTMLElement>(".country-banner").forEach((banner) => {
          const enter = () => {
            gsap.to(banner, { y: -6, duration: 0.28, ease: "power2.out" });
          };
          const leave = () => {
            gsap.to(banner, { y: 0, duration: 0.28, ease: "power2.out" });
          };
          banner.addEventListener("mouseenter", enter);
          banner.addEventListener("mouseleave", leave);
          hoverCleanups.push(() => {
            banner.removeEventListener("mouseenter", enter);
            banner.removeEventListener("mouseleave", leave);
          });
        });

        ScrollTrigger.batch(scope.querySelectorAll(".rise"), {
          start: "top 88%",
          once: true,
          interval: 0.08,
          batchMax: 6,
          onEnter: (batch) => {
            gsap.from(batch, {
              y: 28,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: "power2.out",
              overwrite: true,
            });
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
                scrub: 0.5,
              },
            },
          );
        }

        return () => {
          split?.revert();
          hoverCleanups.forEach((cleanup) => cleanup());
          hoverCleanupsEarly.forEach((cleanup) => cleanup());
        };
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = scope.querySelector<HTMLElement>(".dest-pin");
        const track = scope.querySelector<HTMLElement>(".dest-track");
        if (!pin || !track) return;
        const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top 14%",
            end: () => `+=${Math.max(distance(), 1)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      void document.fonts?.ready.then(refresh);
      };

      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(setup);
      });

      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
        mm?.revert();
      };
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return <div ref={root}>{children}</div>;
}
