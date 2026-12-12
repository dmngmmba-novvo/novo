import type { Metadata } from "next";
import { Suspense } from "react";
import { CountryDetail } from "@/components/country-detail";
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
  return { title: country ? `Study in ${country.name}` : "Study abroad" };
}

export default function StudyAbroadCountryPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-72 animate-pulse bg-muted" role="status" aria-label="Loading country" />}>
      <StudyAbroadCountryContent params={params} />
    </Suspense>
  );
}

async function StudyAbroadCountryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CountryDetail slug={slug} />;
}
