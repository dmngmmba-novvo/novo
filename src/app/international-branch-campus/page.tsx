import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { branchCampuses } from "@/lib/branch-campuses";

export const metadata: Metadata = {
  title: "International branch campus",
  description:
    "International university campuses in India, including Illinois Tech, Aberdeen, Bristol, Liverpool, York, and Victoria University.",
};

export default function InternationalBranchCampusPage() {
  return (
    <>
      <section className="bg-[#0c3c3c] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">
            International branch campus
          </p>
          <h1 className="page-enter mt-2 max-w-3xl text-4xl tracking-tight sm:text-5xl">
            Study an international degree at a campus in India.
          </h1>
          <p className="page-enter mt-4 max-w-2xl text-sm leading-7 text-white/80">
            These campuses bring university study from the United States, the United Kingdom, and Australia to Mumbai, Bengaluru, and Gurugram. Compare programmes, fees, and entry notes for 2027 admissions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {branchCampuses.map((campus) => (
            <a
              key={campus.slug}
              href={`#${campus.slug}`}
              className="rounded-2xl border border-border bg-white px-4 py-4 hover:bg-secondary"
            >
              <span className="block text-sm font-semibold text-[#0c3c3c]">{campus.name}</span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {campus.city} · {campus.country}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 pb-12 sm:px-6">
        {branchCampuses.map((campus) => (
          <article
            key={campus.slug}
            id={campus.slug}
            className="scroll-mt-28 overflow-hidden rounded-[1.6rem] border border-border bg-white"
          >
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-72 bg-[#f7f4ee] lg:min-h-full">
                <Image
                  src={campus.image}
                  alt={`${campus.name} campus information for ${campus.city}`}
                  fill
                  className="object-contain p-3"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f6b5c]">
                  {campus.city} · {campus.country}
                </p>
                <h2 className="mt-2 text-3xl tracking-tight text-[#0c3c3c]">{campus.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{campus.summary}</p>

                <h3 className="mt-5 text-sm font-semibold text-[#0c3c3c]">Highlights</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                  {campus.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="mt-5 text-sm font-semibold text-[#0c3c3c]">Programmes</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                  {campus.programmes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="mt-5 text-sm font-semibold text-[#0c3c3c]">Fees and scholarships</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                  {campus.fees.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="mt-5 text-sm font-semibold text-[#0c3c3c]">Admission and study notes</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
                  {campus.notes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
        <p className="text-sm leading-6 text-muted-foreground">
          Fees, seats, scholarships, and entry rules can change. Confirm the current position for the chosen campus before applying.
        </p>
      </section>

      <EnquiryPanel
        image="/images/branch-campuses/york-mumbai.jpg"
        alt="University of York Mumbai campus information"
        eyebrow="International branch campus"
        title="Ask about a campus in India"
        copy="Share the course, the city, and the intake year. The desk will help compare the campus options."
        defaultInterest="International Branch Campus"
      />
    </>
  );
}
