"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { countries } from "@/lib/countries";

gsap.registerPlugin(useGSAP);

export function CountryRibbon() {
  const root = useRef<HTMLElement>(null);
  const loop = [...countries, ...countries];

  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>(".marquee-track");
      if (!track) return;
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (media.matches) return;
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 78,
        ease: "none",
        repeat: -1,
      });
      const pause = () => tween.pause();
      const play = () => tween.play();
      track.addEventListener("mouseenter", pause);
      track.addEventListener("mouseleave", play);
      track.addEventListener("focusin", pause);
      track.addEventListener("focusout", play);
      return () => {
        track.removeEventListener("mouseenter", pause);
        track.removeEventListener("mouseleave", play);
        track.removeEventListener("focusin", pause);
        track.removeEventListener("focusout", play);
        tween.kill();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="country-ribbon relative overflow-hidden bg-[#0c3c3c] text-white"
      aria-label="Study destinations"
    >
      <div className="h-1 bg-[linear-gradient(90deg,#cc9c54,#f0d7a4,#246c60,#cc9c54)]" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pt-3 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0d7a4]">
          Destinations we guide
        </p>
        <Link href="/study-abroad" className="text-xs font-semibold text-white/85 hover:text-[#f0d7a4]">
          View every country
        </Link>
      </div>
      <div className="relative py-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0c3c3c] to-transparent sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0c3c3c] to-transparent sm:w-16" />
        <div className="marquee-track flex w-max items-center gap-2.5 will-change-transform">
          {loop.map((country, index) => (
            <Link
              key={`${country.slug}-${index}`}
              href={`/study-abroad/${country.slug}`}
              aria-hidden={index >= countries.length ? true : undefined}
              tabIndex={index >= countries.length ? -1 : undefined}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/8 py-1.5 pl-1.5 pr-3.5 text-sm font-medium whitespace-nowrap text-[#f7f4ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#cc9c54]/70 hover:bg-white/14"
            >
              <span className="flex size-7 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-[#cc9c54]/70">
                <Image
                  src={country.flag}
                  alt=""
                  width={28}
                  height={18}
                  loading="eager"
                  className="h-[18px] w-7 object-cover"
                />
              </span>
              {country.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="h-px bg-[#cc9c54]/35" />
    </section>
  );
}
