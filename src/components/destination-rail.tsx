"use client";

import Image from "next/image";
import { useState } from "react";
import { destinations } from "@/lib/content";

export function DestinationRail() {
  const [active, setActive] = useState(0);
  const current = destinations[active];

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Study destinations">
        {destinations.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={active === index}
            id={`dest-tab-${index}`}
            aria-controls="dest-panel"
            onClick={() => setActive(index)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3 text-sm transition-colors ${
              active === index
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary"
            }`}
          >
            <Image
              src={item.flag}
              alt=""
              width={28}
              height={18}
              className="h-4 w-6 rounded-[2px] object-cover"
            />
            {item.name}
          </button>
        ))}
      </div>
      <div
        id="dest-panel"
        role="tabpanel"
        aria-labelledby={`dest-tab-${active}`}
        className="mt-4 grid overflow-hidden rounded-[1.4rem] border border-border bg-card sm:grid-cols-[0.9fr_1.1fr]"
      >
        <div className="relative min-h-56">
          <Image
            src={current.image}
            alt={current.alt}
            fill
            className="object-cover"
            sizes="(min-width: 640px) 40vw, 100vw"
          />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Destination</p>
          <div className="mt-2 flex items-center gap-3">
            <Image
              src={current.flag}
              alt={`${current.name} flag`}
              width={42}
              height={28}
              className="h-7 w-10 rounded-sm object-cover ring-1 ring-border"
            />
            <h3 className="font-heading text-4xl">{current.name}</h3>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <p>{current.note}</p>
            <p>
              <span className="font-medium text-foreground">Often considered for: </span>
              {current.courses}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
