import type { Metadata } from "next";
import Image from "next/image";
import { CountryBanner } from "@/components/country-banner";
import { CountryRibbon } from "@/components/country-ribbon";
import { EnquiryForm } from "@/components/enquiry-form";
import { FaqShowcase } from "@/components/faq-showcase";
import { LinkButton } from "@/components/link-button";
import { countries, tabCountries } from "@/lib/countries";
import {
  admissionSteps,
  applicationDocuments,
  bookletFaqs,
  costItems,
  evaluationParameters,
  familyQuestions,
  fundingSources,
  policyUpdates,
  profileAreas,
  studyBenefits,
  studyLimits,
  visaDocuments,
} from "@/lib/booklet";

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

function studyAbroadTopic(question: string) {
  if (/scam|refus|guarantee/i.test(question)) return "Safety";
  if (/scholarship|cost|fund/i.test(question)) return "Costs";
  if (/visa|work|recogn/i.test(question)) return "Visa and work";
  if (/IELTS|score|English/i.test(question)) return "Language";
  return "Planning";
}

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
          <LinkButton href="/contact" className="page-enter mt-6 h-12 rounded-full bg-[#1f6b5c] px-5 text-white hover:bg-[#1f6b5c]/90">
            Ask for a study abroad review
          </LinkButton>
        </div>
        <div className="page-enter relative min-h-72 overflow-hidden rounded-[1.6rem]">
          <Image
            src="/images/students.jpg"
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

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Is studying abroad the right plan?</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Studying abroad means completing part or all of an education in another country. It can open different teaching styles and specialised programmes, and it is also a major academic, financial, and personal commitment. The plan is built around the student profile first. Admission, scholarships, visas, and jobs are not guaranteed. Final decisions rest with universities and government authorities.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-xl font-bold">Possible benefits</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
              {studyBenefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl bg-[#e4efeb] p-5">
            <h3 className="text-xl font-bold">Limits to weigh</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
              {studyLimits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Six questions every family should answer</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {familyQuestions.map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-border bg-white p-5">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">What the first consultation covers</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          These twelve areas guide the shortlist conversation. They do not measure a student&apos;s full potential or predict a career.
        </p>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {profileAreas.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-white px-4 py-3 text-sm leading-6 text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Five checks before a shortlist</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {evaluationParameters.map(([title, copy], index) => (
            <article key={title} className="rounded-2xl bg-[#f7f4ee] p-4">
              <p className="text-sm font-bold text-[#c6a15a]">0{index + 1}</p>
              <h3 className="mt-1 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">From the first idea to arrival</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          This is a typical path. Order, timing, and requirements differ by country, university, and course. Follow each institution&apos;s official instructions.
        </p>
        <ol className="mt-5 grid gap-2 md:grid-cols-2">
          {admissionSteps.map((item, index) => (
            <li key={item} className="flex gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm leading-6">
              <span className="font-bold text-[#1f6b5c]">{String(index + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Documents, costs, and funding</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-xl font-bold">Application documents</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {applicationDocuments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-xl font-bold">Funding and visa documents</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {visaDocuments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl bg-[#f4ead4] p-5">
            <h3 className="text-xl font-bold">Cost worksheet</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6">
              {costItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl bg-[#e4efeb] p-5">
            <h3 className="text-xl font-bold">Ways families fund study</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6">
              {fundingSources.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6">
              Scholarships are competitive. Check each official scholarship page and deadline. Never pay anyone to secure a scholarship.
            </p>
          </article>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Use the document list published by the university and the government for the student&apos;s case. Keep scanned copies and originals organised, and start early.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Rules families should recheck</h2>
        <ul className="mt-4 space-y-2">
          {policyUpdates.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-white px-4 py-3 text-sm leading-6">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Confirm each rule on the official government site before relying on it. Immigration pages change.
        </p>
      </section>

      <div className="pb-12">
        <FaqShowcase
          eyebrow="Study abroad questions"
          title="Answers families check before they apply."
          copy="Search the study abroad questions, or narrow them by topic."
          items={bookletFaqs.map((item) => ({
            q: item.q,
            a: item.a,
            topic: studyAbroadTopic(item.q),
          }))}
        />
      </div>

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
