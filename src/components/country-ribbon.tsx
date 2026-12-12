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
        duration: 88,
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
      className="country-ribbon relative overflow-hidden border-y border-[#e6e0d4] bg-[#f7f4ee]"
      aria-label="Study destinations"
    >
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 pb-3 pt-5 sm:px-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1f6b5c]">Study destinations</p>
          <p className="mt-1 text-lg font-bold tracking-tight text-[#0c3c3c]">Countries with a page of their own</p>
        </div>
        <Link
          href="/study-abroad"
          className="hidden text-sm font-semibold text-[#1f6b5c] underline-offset-4 hover:underline sm:inline"
        >
          View every country
        </Link>
      </div>
      <div className="relative bg-[#0c3c3c] py-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0c3c3c] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0c3c3c] to-transparent sm:w-20" />
        <div className="marquee-track flex w-max items-center will-change-transform">
          {loop.map((country, index) => (
            <Link
              key={`${country.slug}-${index}`}
              href={`/study-abroad/${country.slug}`}
              aria-hidden={index >= countries.length ? true : undefined}
              tabIndex={index >= countries.length ? -1 : undefined}
              className="group flex items-center gap-3 border-r border-white/10 px-5 py-1 text-[#f7f4ee] transition-colors hover:bg-white/6"
            >
              <span className="flex h-8 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(198,161,90,0.85)]">
                <Image
                  src={country.flag}
                  alt=""
                  width={44}
                  height={28}
                  loading="eager"
                  className="h-7 w-11 object-cover"
                />
              </span>
              <span className="whitespace-nowrap">
                <span className="block text-sm font-semibold leading-5 tracking-tight">{country.name}</span>
                <span className="block text-[11px] leading-4 text-[#d4b06a]">
                  {country.universitiesListed} universities
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="h-1 bg-[linear-gradient(90deg,#c6a15a,transparent_28%,#1f6b5c_62%,#c6a15a)]" />
    </section>
  );
}
