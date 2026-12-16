"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined") {
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const ease = "power3.out";

function list(scope: ParentNode, selector: string) {
  return scope.querySelectorAll<HTMLElement>(selector);
}

export function armSafety(scope: ParentNode) {
  const id = window.setTimeout(() => {
    list(scope, ".rise, .page-enter, .hero-kicker, .hero-title, .hero-copy, .hero-actions, .hero-photo, .hero-float, .hero-stat").forEach((el) => {
      if (gsap.isTweening(el)) return;
      if (Number(gsap.getProperty(el, "opacity")) < 0.05) {
        gsap.set(el, { opacity: 1, y: 0 });
      }
    });
    list(scope, ".draw-rule").forEach((el) => {
      if (gsap.isTweening(el)) return;
      if (Number(gsap.getProperty(el, "scaleX")) < 0.05) {
        gsap.set(el, { scaleX: 1, transformOrigin: "center center" });
      }
    });
  }, 4000);

  return () => window.clearTimeout(id);
}

export function bindLift(scope: ParentNode) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return () => {};
  }

  const cleanups: Array<() => void> = [];

  list(scope, ".lift").forEach((item) => {
    const enter = () => gsap.to(item, { y: -6, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    const leave = () => gsap.to(item, { y: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" });
    item.addEventListener("mouseenter", enter);
    item.addEventListener("mouseleave", leave);
    cleanups.push(() => {
      item.removeEventListener("mouseenter", enter);
      item.removeEventListener("mouseleave", leave);
    });
  });

  list(scope, ".dest-tile").forEach((tile) => {
    const photo = tile.querySelector<HTMLElement>(".dest-photo");
    if (!photo) return;
    const enter = () => gsap.to(photo, { scale: 1.06, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    const leave = () => gsap.to(photo, { scale: 1, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    tile.addEventListener("mouseenter", enter);
    tile.addEventListener("mouseleave", leave);
    cleanups.push(() => {
      tile.removeEventListener("mouseenter", enter);
      tile.removeEventListener("mouseleave", leave);
    });
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

function countUp(scope: ParentNode, tweens: gsap.core.Tween[]) {
  const band = scope.querySelector<HTMLElement>(".stat-band");
  if (!band) return;

  const cells = list(band, ".hero-stat");
  ScrollTrigger.create({
    trigger: band,
    start: "top 82%",
    once: true,
    onEnter: () => {
      if (cells.length) {
        tweens.push(
          gsap.fromTo(
            cells,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease, overwrite: "auto" },
          ),
        );
      }

      list(band, "[data-count]").forEach((el) => {
        const raw = el.dataset.count ?? "";
        const end = Number(raw);
        if (!raw || !Number.isFinite(end)) return;
        const suffix = el.dataset.suffix ?? "";
        const finalText = el.dataset.final ?? el.textContent ?? "";
        const counter = { n: 0 };
        el.textContent = `0${suffix}`;
        tweens.push(
          gsap.to(counter, {
            n: end,
            duration: 1.35,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(counter.n).toLocaleString("en-IN")}${suffix}`;
            },
            onComplete: () => {
              el.textContent = finalText;
            },
          }),
        );
      });
    },
  });
}

export function playScrollMotion(scope: ParentNode) {
  const tweens: gsap.core.Tween[] = [];

  const rise = list(scope, ".rise");
  if (rise.length) {
    ScrollTrigger.batch(rise, {
      start: "top 86%",
      once: true,
      interval: 0.08,
      batchMax: 4,
      onEnter: (batch) => {
        tweens.push(
          gsap.fromTo(
            batch,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, stagger: 0.07, ease, overwrite: "auto" },
          ),
        );
      },
    });
  }

  const rules = list(scope, ".draw-rule");
  if (rules.length) {
    gsap.set(rules, { scaleX: 0, transformOrigin: "center center" });
    ScrollTrigger.batch(rules, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        tweens.push(
          gsap.to(batch, {
            scaleX: 1,
            duration: 0.7,
            stagger: 0.06,
            ease: "power2.out",
            transformOrigin: "center center",
            overwrite: "auto",
          }),
        );
      },
    });
  }

  countUp(scope, tweens);

  const unlift = bindLift(scope);
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  return () => {
    tweens.forEach((tween) => tween.kill());
    unlift();
    window.removeEventListener("load", refresh);
  };
}

function at(
  timeline: gsap.core.Timeline,
  targets: NodeListOf<HTMLElement>,
  from: gsap.TweenVars,
  to: gsap.TweenVars,
  position: number,
) {
  if (!targets.length) return;
  timeline.fromTo(targets, from, to, position);
}

export function playHomeIntro(scope: ParentNode) {
  const timeline = gsap.timeline({ defaults: { ease } });
  const photo = scope.querySelector<HTMLElement>(".hero-photo-img");

  at(timeline, list(scope, ".hero-kicker"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0);
  at(timeline, list(scope, ".hero-title"), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.08);
  at(timeline, list(scope, ".hero-copy"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.18);
  at(timeline, list(scope, ".hero-actions"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.28);
  at(timeline, list(scope, ".hero-photo"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.1);
  at(timeline, list(scope, ".hero-float"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 }, 0.38);

  if (photo) {
    timeline.fromTo(photo, { scale: 1.08 }, { scale: 1, duration: 1.35, ease: "power2.out" }, 0.1);
  }

  return timeline;
}

export function playPageEnter(scope: HTMLElement) {
  const enters = list(scope, ".page-enter");
  if (enters.length) {
    return gsap.fromTo(
      enters,
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease, clearProps: "transform" },
    );
  }

  if (scope.querySelector(".rise")) return null;

  return gsap.fromTo(
    scope,
    { opacity: 0.4, y: 12 },
    { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "opacity,transform" },
  );
}
