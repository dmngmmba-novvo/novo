"use client";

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
            className={`min-h-11 shrink-0 rounded-full border px-4 text-sm transition-colors ${
              active === index
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        id="dest-panel"
        role="tabpanel"
        aria-labelledby={`dest-tab-${active}`}
        className="mt-4 grid gap-4 rounded-[1.4rem] border border-border bg-card p-6 sm:grid-cols-[0.8fr_1.2fr] sm:p-8"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Destination</p>
          <h3 className="mt-2 font-heading text-4xl">{current.name}</h3>
        </div>
        <div className="space-y-3 text-sm leading-6 text-muted-foreground">
          <p>{current.note}</p>
          <p>
            <span className="font-medium text-foreground">Often considered for: </span>
            {current.courses}
          </p>
        </div>
      </div>
    </div>
  );
}
