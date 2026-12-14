import Image from "next/image";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";
import { LinkButton } from "@/components/link-button";
import { getCountry } from "@/lib/countries";
import { SaveCountry } from "@/components/save-country";

export function CountryDetail({ slug }: { slug: string }) {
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
        <div className="absolute inset-0 bg-[#082828]/70" />
        <div className="relative mx-auto flex min-h-[22rem] max-w-7xl flex-col justify-end px-4 py-10 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <Image src={country.flag} alt="" width={48} height={32} className="h-8 w-12 rounded-sm object-cover" />
            <p className="text-sm uppercase tracking-[0.16em] text-[#d4b06a]">Study destination</p>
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
        <article className="rounded-2xl bg-[#e4efeb] p-6">
          <h2 className="text-2xl font-bold">Why study in {country.name}</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{country.why}</p>
        </article>
      </section>

      {country.facts ? (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <h2 className="text-2xl font-bold">Study notes for {country.name}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{country.facts.summary}</p>
          {country.facts.intakes ? (
            <p className="mt-2 text-sm font-medium">Intakes: {country.facts.intakes}</p>
          ) : null}
          <dl className="mt-5 grid gap-3 md:grid-cols-2">
            {[
              ["Culture, climate, and sectors", country.facts.culture],
              ["Language and scores", country.facts.language],
              ["Tuition", country.facts.tuition],
              ["Living costs", country.facts.living],
              ["Work during study", country.facts.work],
              ["After study", country.facts.postStudy],
              ["Popular courses", country.facts.courses],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-border bg-white p-4">
                <dt className="text-sm font-semibold text-[#0c3c3c]">{label}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            These are planning figures. Fees, work rules, and visa requirements change, so confirm the current position for the intake year before applying.
          </p>
        </section>
      ) : null}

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
        {country.universities.length > 0 ? (
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Names are a selection from the university list. A listing is not an endorsement, ranking, partnership, or admission claim.
          </p>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Ask about {country.name}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the course family, intake, and budget. The desk will suggest a next step.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <LinkButton href="/study-abroad" variant="outline" className="mt-5 h-11 rounded-full px-4">
              Back to study abroad
            </LinkButton>
            <SaveCountry slug={country.slug} name={country.name} />
          </div>
        </div>
        <EnquiryForm defaultInterest="Study Abroad" />
      </section>
    </>
  );
}
