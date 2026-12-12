import type { Metadata } from "next";
import { CountryBanner } from "@/components/country-banner";
import { CountryRibbon } from "@/components/country-ribbon";
import { tabCountries } from "@/lib/countries";

export const metadata: Metadata = {
  title: "Countries",
  description: "Study destinations with country banners, university counts, and listed universities.",
};

export default function CountriesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">Countries</p>
        <h1 className="page-enter mt-2 text-4xl tracking-tight sm:text-5xl">Study destinations</h1>
        <p className="page-enter mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Each banner shows the country name and how many universities are listed for that destination.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tabCountries.map((country) => (
            <CountryBanner key={country.slug} country={country} />
          ))}
        </div>
      </section>
      <CountryRibbon />
    </>
  );
}
