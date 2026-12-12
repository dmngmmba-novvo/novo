import type { Metadata } from "next";
import Image from "next/image";
import { CountryBanner } from "@/components/country-banner";
import { CountryRibbon } from "@/components/country-ribbon";
import { EnquiryForm } from "@/components/enquiry-form";
import { LinkButton } from "@/components/link-button";
import { countries, tabCountries } from "@/lib/countries";

export const metadata: Metadata = {
  title: "Study abroad",
  description:
    "Study abroad guidance from NovoEduversity, with a page for each destination, university lists, and admissions support.",
};

const includes = [
  ["Career design", "The course is chosen against the student's direction, not only against a popular country."],
  ["Shortlisting", "Country and university options matched to profile, budget, and intake timing."],
  ["Applications", "Forms, essays, and statements of purpose prepared with the student."],
  ["Funding", "Scholarship search and education loan assistance where the family needs it."],
  ["IELTS preparation", "Training aimed at the score the chosen universities actually ask for."],
  ["Visa and departure", "Visa guidance, mock interviews, and a briefing before travel."],
];

export default function StudyAbroadPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">Study abroad</p>
          <h1 className="page-enter mt-2 text-4xl tracking-tight sm:text-5xl">
            Choose a country, then open its page.
          </h1>
          <p className="page-enter mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Each destination has its own page with the industry focus, why students consider it, and the universities currently named for that country.
          </p>
          <LinkButton href="/contact" className="page-enter mt-6 h-12 rounded-full bg-[#ff6a56] px-5 text-white hover:bg-[#ff6a56]/90">
            Ask for a study abroad review
          </LinkButton>
        </div>
        <div className="page-enter relative min-h-72 overflow-hidden rounded-[1.6rem]">
          <Image
            src="/images/scenes/hero-campus.jpg"
            alt="Students walking together across a university campus"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
            priority
          />
        </div>
      </section>

      <CountryRibbon />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-bold">All countries</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {countries.length} destinations. Open a country to see its page.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {countries.map((country) => (
            <a
              key={country.slug}
              href={`/study-abroad/${country.slug}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-white px-3 py-3 hover:bg-secondary"
            >
              <Image src={country.flag} alt="" width={40} height={28} className="h-7 w-10 rounded-sm object-cover" />
              <span>
                <span className="block text-sm font-semibold">{country.name}</span>
                <span className="text-xs text-muted-foreground">{country.universitiesListed} universities</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Destination banners</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tabCountries.map((country) => (
            <CountryBanner key={country.slug} country={country} href={`/study-abroad/${country.slug}`} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {includes.map(([title, copy]) => (
            <article key={title} className="rise rounded-2xl border border-border bg-white p-5">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Ask for a study abroad review</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the current qualification, preferred countries, and intake year. The desk will suggest a sensible next step.
          </p>
        </div>
        <EnquiryForm defaultInterest="Study Abroad" />
      </section>
    </>
  );
}
