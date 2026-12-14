import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/content";
import { careerStages, reportCovers } from "@/lib/booklet";

export const metadata: Metadata = {
  title: "Career architect",
  description:
    "NeuroGlyph-MBA career counselling from NovoEduversity, using dermatoglyphics and psychometric tools to build a personal career blueprint.",
};

const steps = [
  ["Discovery", "Dermatoglyphics analysis, psychometric testing, and a one-to-one conversation map how the student learns and decides."],
  ["Alignment", "Neurological notes are read beside interests, values, and family goals so options feel livable, not only impressive."],
  ["Architecture", "A written career blueprint covers courses, exams, skills, and milestones on a realistic timeline."],
  ["Momentum", "Follow-up mentoring reviews progress and adjusts the plan as results and opportunities change."],
];

const offerings = [
  "Dermatoglyphics assessment of all ten fingerprints",
  "Career counselling for Class 10, Class 12, graduates, and career changers",
  "Aptitude measures covering reasoning, language, spatial ability, and creative thinking",
  "Admission assistance when the chosen path needs a college application",
  "Mentorship through academic and early career decisions",
  "Mid-brain activation programmes for ages 6 to 16",
  "Mind-body alignment sessions for ages 17 and above",
];

export default function CareerPage() {
  return (
    <>
      <PageHero
        kicker="Career architect · NeuroGlyph-MBA"
        title={
          <>
            Understand Yourself. Discover Your Direction.
            <br />
            Build Your Future with NeuroGlyph-MBA.
          </>
        }
        titleClassName="mt-3 font-heading text-3xl leading-[1.12] tracking-tight sm:text-5xl"
        copy="NeuroGlyph-MBA combines dermatoglyphics, brain-lobe mapping, and psychometric intelligence so students and professionals can see a direction with more confidence."
        image="/images/blueprint.jpg"
        alt="Visual of a fingerprint and brain used to represent career blueprint work"
        interest="Career counselling"
      />
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-3 md:grid-cols-2">
          {steps.map(([title, copy], index) => (
            <article key={title} className="rise rounded-2xl border border-border bg-card p-5">
              <p className="font-heading text-3xl text-gold">0{index + 1}</p>
              <h2 className="mt-1 font-heading text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl">What a family can ask for</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
            {offerings.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-card px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] bg-teal-deep p-6 text-[#f6f3ec] sm:p-8">
          <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">Session notes</p>
          <h2 className="mt-2 font-heading text-3xl">About 60 minutes, in person.</h2>
          <p className="mt-3 text-sm leading-7 text-[#f6f3ec]/80">
            Career counselling sessions are offered offline and in person from Gohana Road, Panipat.
            The NeuroGlyph desk can also be reached on {site.neuroPhone} or at {site.neuroEmail}.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#f6f3ec]/80">
            Published notes from the practice mention more than 5,000 lives shaped and 25+ years of
            experience. Treat those figures as the practice&apos;s own description of its work.
          </p>
          <a href={site.neuroPhoneHref} className="mt-6 inline-flex h-11 items-center rounded-full bg-gold px-4 text-sm font-medium text-[#1a1408]">
            Call {site.neuroPhone}
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="font-heading text-3xl">Assessment first, then a recommendation</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Career choices often follow imitation, social trends, or advice that has not been tested. The career architecture approach studies the profile before recommending a stream, a university, or a career direction. Assessment is one input into counselling, not a prediction of the student&apos;s future.
        </p>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {reportCovers.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6 text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="font-heading text-3xl">Support at each stage</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {careerStages.map(([age, title, copy]) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm font-semibold text-primary">{age}</p>
              <h3 className="mt-1 font-heading text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-4xl">Request a counselling slot</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Tell us the student&apos;s class or current role. Parents are welcome on the first call.
          </p>
        </div>
        <EnquiryForm defaultInterest="Career counselling" />
      </section>
    </>
  );
}
