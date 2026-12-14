"use client";

import { useEffect, useState } from "react";

const key = "novo-shortlist";

export function readShortlist(): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeShortlist(slugs: string[]) {
  window.localStorage.setItem(key, JSON.stringify(slugs.slice(0, 8)));
  window.dispatchEvent(new Event("novo-shortlist"));
}

export function SaveCountry({ slug, name }: { slug: string; name: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readShortlist().includes(slug));
    sync();
    window.addEventListener("novo-shortlist", sync);
    return () => window.removeEventListener("novo-shortlist", sync);
  }, [slug]);

  return (
    <button
      type="button"
      className="mt-4 inline-flex h-11 items-center rounded-full border border-[#0c3c3c]/20 bg-white px-4 text-sm font-semibold text-[#0c3c3c]"
      aria-pressed={saved}
      onClick={() => {
        const current = readShortlist();
        const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
        writeShortlist(next);
      }}
    >
      {saved ? `Remove ${name} from shortlist` : `Save ${name} to shortlist`}
    </button>
  );
}
