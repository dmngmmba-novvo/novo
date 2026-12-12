import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { LinkButton } from "@/components/link-button";
import { countries, getCountry } from "@/lib/countries";

export function generateStaticParams() {
  return countries.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  return { title: country ? `Study in ${country.name}` : "Country" };
}

export default function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-72 animate-pulse bg-muted" role="status" aria-label="Loading country" />}>
      <CountryDetail params={params} />
    </Suspense>
  );
}

async function CountryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  return (
    <>
      <section className="relative min-h-[22rem] overflow-hidden">
        {country.photo ? (
          <Image src={country.photo} alt="" fill className="object-cover" sizes="100vw" priority />
        ) : (
          <Image src={country.flag} alt="" fill className="object-cover" sizes="100vw" priority />
        )}
        <div className="absolute inset-0 bg-[#0d2158]/70" />
        <div className="relative mx-auto flex min-h-[22rem] max-w-7xl flex-col justify-end px-4 py-10 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <Image src={country.flag} alt="" width={48} height={32} className="h-8 w-12 rounded-sm object-cover" />
            <p className="text-sm uppercase tracking-[0.16em] text-[#fdaf4d]">Study destination</p>
          </div>
          <h1 className="mt-3 text-4xl font-bold sm:text-6xl">{country.name}</h1>
          <p className="mt-2 text-white/85">{country.universitiesListed} universities listed</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-2xl font-bold">Industry focus</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{country.industry}</p>
        </article>
        <article className="rounded-2xl bg-[#dbe8ff] p-6">
          <h2 className="text-2xl font-bold">Why study in {country.name}</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{country.why}</p>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-bold">Universities</h2>
        {country.universities.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {country.universities.slice(0, 5).map((university) => (
              <li key={university} className="rounded-2xl border border-border bg-white px-4 py-4 text-sm font-medium">
                {university}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Named universities for {country.name} are confirmed during counselling. The current list has{" "}
            {country.universitiesListed} {country.universitiesListed === 1 ? "university" : "universities"}.
          </p>
        )}
        {country.universities.length > 0 && country.universities.length < 5 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            These are the universities currently named for {country.name}. A counsellor can add further options from the listed set.
          </p>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Ask about {country.name}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the course family, intake, and budget. The desk will suggest a next step.
          </p>
          <LinkButton href="/countries" variant="outline" className="mt-5 h-11 rounded-full px-4">
            Back to countries
          </LinkButton>
        </div>
        <EnquiryForm defaultInterest="Study Abroad" />
      </section>
    </>
  );
}
