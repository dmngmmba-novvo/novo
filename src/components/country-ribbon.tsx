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
        duration: 96,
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
      className="country-ribbon relative overflow-hidden bg-[#f7f4ee] py-8"
      aria-label="Study destinations"
    >
      <div className="mx-auto mb-5 flex max-w-7xl items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1f6b5c]">Study destinations</p>
          <h2 className="mt-1 text-2xl tracking-tight text-[#0c3c3c] sm:text-3xl">Explore a country, then open its page</h2>
        </div>
        <Link
          href="/study-abroad"
          className="hidden rounded-full border border-[#0c3c3c]/15 bg-white px-4 py-2 text-sm font-semibold text-[#0c3c3c] shadow-sm hover:border-[#c6a15a] sm:inline-flex"
        >
          View every country
        </Link>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f7f4ee] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f7f4ee] to-transparent sm:w-24" />
        <div className="marquee-track flex w-max items-stretch gap-3 px-3 will-change-transform">
          {loop.map((country, index) => (
            <Link
              key={`${country.slug}-${index}`}
              href={`/study-abroad/${country.slug}`}
              aria-hidden={index >= countries.length ? true : undefined}
              tabIndex={index >= countries.length ? -1 : undefined}
              className="group flex min-w-[13.5rem] items-center gap-3 rounded-2xl border border-[#e6e0d4] bg-white px-3 py-2.5 shadow-[0_10px_24px_-20px_rgba(12,60,60,0.8)] transition-all hover:-translate-y-0.5 hover:border-[#c6a15a] hover:shadow-[0_16px_28px_-20px_rgba(12,60,60,0.7)]"
            >
              <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f7f4ee] ring-1 ring-[#e6e0d4]">
                <Image
                  src={country.flag}
                  alt=""
                  fill
                  loading="eager"
                  className="object-cover"
                  sizes="64px"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-[#0c3c3c]">{country.name}</span>
                <span className="mt-0.5 block text-xs text-[#6d5224]">
                  {country.universitiesListed} {country.universitiesListed === 1 ? "university" : "universities"}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
