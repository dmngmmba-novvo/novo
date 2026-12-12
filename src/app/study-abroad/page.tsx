import type { Metadata } from "next";
import { DestinationRail } from "@/components/destination-rail";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Study abroad",
  description:
    "Study abroad guidance from NovoEduversity: shortlisting, applications, IELTS preparation, scholarships, visas, and pre-departure support.",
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
      <PageHero
        kicker="Study abroad"
        title="A global degree, planned as carefully as the application."
        copy="End-to-end support from the first shortlist to the week before departure, across 41+ countries, 1,000+ universities, and 50,000 courses."
        image="/images/students.jpg"
        alt="Students considering international university options"
        interest="Study abroad"
      />
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {includes.map(([title, copy]) => (
            <article key={title} className="rise rounded-2xl border border-border bg-card p-5">
              <h2 className="font-heading text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="font-heading text-3xl">Explore a destination</h2>
        <div className="mt-5">
          <DestinationRail />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-4xl">Ask for a study abroad review</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the current qualification, preferred countries, and intake year. The desk will
            suggest a sensible next step.
          </p>
        </div>
        <EnquiryForm defaultInterest="Study abroad" />
      </section>
    </>
  );
}
