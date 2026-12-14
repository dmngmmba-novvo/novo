import type { Metadata } from "next";
import { PathFinder } from "@/components/path-finder";
import { CostPlanner, CountryCompare, ReadyCheck, ShortlistBoard, type CompareCountry } from "@/components/planner-tools";
import { countries } from "@/lib/countries";

export const metadata: Metadata = {
  title: "Study planner",
  description: "Compare destinations, estimate a study budget, save a shortlist, and check planning readiness with NovvoEduversity.",
};

const compareCountries: CompareCountry[] = countries.map((country) => ({
  slug: country.slug,
  name: country.name,
  flag: country.flag,
  universitiesListed: country.universitiesListed,
  intakes: country.facts?.intakes,
  tuition: country.facts?.tuition,
  living: country.facts?.living,
  language: country.facts?.language,
  work: country.facts?.work,
  courses: country.facts?.courses,
}));

export default function PlannerPage() {
  return (
    <>
      <section className="bg-[#0c3c3c] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Study planner</p>
          <h1 className="page-enter mt-2 max-w-3xl text-4xl tracking-tight sm:text-5xl">Compare the options before the application starts.</h1>
          <p className="page-enter mt-4 max-w-2xl text-sm leading-7 text-white/80">
            These tools help a family organise the first decisions: where to begin, which countries to compare, what the study budget includes, and whether the shortlist is ready for a counsellor.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <PathFinder />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <h2 className="text-3xl font-bold">Compare destinations</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Place countries side by side using the planning notes already prepared for each destination.
        </p>
        <div className="mt-5">
          <CountryCompare countries={compareCountries} />
        </div>
      </section>

      <section className="bg-[#f6f3ec] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold">Estimate the study budget</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Enter the figures your family is working with. The total is a worksheet, not a quotation.
          </p>
          <div className="mt-5">
            <CostPlanner />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Saved shortlist</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Saved countries stay on this device so the next conversation can start from the same list.</p>
          <div className="mt-5">
            <ShortlistBoard countries={compareCountries} />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold">Planning readiness</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Mark the questions a family can already answer. This is a preparation aid, not an admission result.</p>
          <div className="mt-5">
            <ReadyCheck />
          </div>
        </div>
      </section>
    </>
  );
}
