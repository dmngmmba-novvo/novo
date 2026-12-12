"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { countries } from "@/lib/countries";

gsap.registerPlugin(useGSAP);

export function CountryRibbon() {
  const root = useRef<HTMLDivElement>(null);
  const loop = [...countries, ...countries];

  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>(".marquee-track");
      if (!track) return;
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (media.matches) return;
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 70,
        ease: "none",
        repeat: -1,
      });
      return () => {
        tween.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="overflow-hidden border-y border-border bg-[#163a8a] py-3 text-white" aria-label="Study destinations">
      <div className="marquee-track flex w-max items-center gap-3 will-change-transform">
        {loop.map((country, index) => (
          <span
            key={`${country.slug}-${index}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm whitespace-nowrap"
          >
            <Image
              src={country.flag}
              alt=""
              width={28}
              height={18}
              loading="eager"
              className="h-4 w-6 rounded-[2px] object-cover"
            />
            {country.name}
          </span>
        ))}
      </div>
    </div>
  );
}
