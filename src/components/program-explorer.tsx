"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { programAreas, studyPrograms } from "@/lib/programs";

export function ProgramExplorer({ limit }: { limit?: number }) {
  const [area, setArea] = useState<(typeof programAreas)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched = studyPrograms.filter((program) => {
      const areaMatch = area === "All" || program.area === area;
      const textMatch =
        !needle ||
        program.title.toLowerCase().includes(needle) ||
        program.suits.toLowerCase().includes(needle) ||
        program.area.toLowerCase().includes(needle);
      return areaMatch && textMatch;
    });
    return typeof limit === "number" && !needle && area === "All" ? matched.slice(0, limit) : matched;
  }, [area, limit, query]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Study areas">
          {programAreas.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={area === item}
              onClick={() => setArea(item)}
              className={`h-9 rounded-full px-3 text-xs font-semibold ${
                area === item ? "bg-[#0c3c3c] text-white" : "bg-white text-[#4d5f5a] ring-1 ring-[#e0d8c8]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="block w-full sm:max-w-56">
          <span className="sr-only">Search study directions</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a direction"
            aria-label="Search study directions"
            className="h-10 w-full rounded-full border border-[#ddd6c8] bg-white px-4 text-sm outline-none focus:border-[#1f6b5c]"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-[#4d5f5a]" aria-live="polite">
        {visible.length} {visible.length === 1 ? "direction" : "directions"}
      </p>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-[#e0d8c8] bg-white px-4 py-6 text-sm text-[#4d5f5a]">
          No study direction matches that search. Try another word, or choose All.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((program) => (
            <article key={program.title} className="flex flex-col rounded-2xl border border-[#e6e0d4] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f6b5c]">{program.area}</p>
              <h3 className="mt-2 text-lg font-bold text-[#0c3c3c]">{program.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#9a7840]">{program.level}</p>
              <p className="mt-3 text-sm leading-6 text-[#4d5f5a]">{program.suits}</p>
              <p className="mt-2 text-sm leading-6 text-[#4d5f5a]">{program.prepare}</p>
              <Link href={program.href} className="mt-4 text-sm font-semibold text-[#1f6b5c] hover:underline">
                Discuss this direction
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
