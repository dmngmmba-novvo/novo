import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Online test series",
  description:
    "NovoEduversity online test series with structured practice, study materials, and guidance for competitive exam preparation.",
};

export default function TestSeriesPage() {
  return (
    <>
      <PageHero
        kicker="Test series"
        title="Practice that shows where the marks are leaking."
        copy="A structured online test series for competitive exam preparation, with study materials and guidance while a student builds consistency."
        image="/images/global-learning.png"
        alt="Students engaged in guided academic preparation"
        interest="Test series"
      />
      <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-12 sm:px-6 md:grid-cols-3">
        {[
          ["Structured papers", "Timed online tests that follow the pattern of the exam a student is preparing for."],
          ["Study materials", "Notes and practice sets chosen to support the weak areas a test reveals."],
          ["Guidance", "A counsellor can help interpret results and decide whether the exam plan should change."],
        ].map(([title, copy]) => (
          <article key={title} className="rise rounded-2xl border border-border bg-card p-5">
            <h2 className="font-heading text-2xl">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl border border-dashed border-border bg-card p-6" role="status">
          <h2 className="font-heading text-2xl">Access is arranged by the desk</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            There is no public test login on this site yet. Request access and the team will share
            the current series, schedule, and fee for the exam you are preparing for.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-4xl">Ask for test series access</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Name the exam, the attempt year, and whether the student wants full papers or topic tests.
          </p>
        </div>
        <EnquiryForm defaultInterest="Test series" />
      </section>
    </>
  );
}
