"use client";

import { useMemo, useState } from "react";
import { CountryBanner } from "@/components/country-banner";
import type { Country } from "@/lib/countries";

export function CountryFilter({ countries }: { countries: Country[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return countries;
    return countries.filter((country) => country.name.toLowerCase().includes(needle));
  }, [countries, query]);

  return (
    <div>
      <label className="block max-w-md text-sm font-medium">
        Find a country
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by country name"
          className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm"
        />
      </label>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
      </p>
      {filtered.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-border bg-white px-4 py-6 text-sm text-muted-foreground">
          No country matches that name. Try a shorter spelling, or clear the search.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((country) => (
            <CountryBanner key={country.slug} country={country} href={`/study-abroad/${country.slug}`} />
          ))}
        </div>
      )}
    </div>
  );
}
