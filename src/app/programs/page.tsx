import type { Metadata } from "next";
import { ProgramExplorer } from "@/components/program-explorer";
import { LinkButton } from "@/components/link-button";
import { guidanceSteps } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Study directions",
  description: "Explore study directions by interest, then plan preparation, country, and application support with NovvoEduversity.",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-[#0c3c3c] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Study directions</p>
          <h1 className="page-enter mt-2 max-w-3xl text-4xl tracking-tight sm:text-5xl">Find a study direction before the application starts.</h1>
          <p className="page-enter mt-4 max-w-2xl text-sm leading-7 text-white/80">
            Browse by interest, then use counselling to check preparation, cost, and whether India, online study, or an overseas programme is the better fit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <ProgramExplorer />
      </section>

      <section className="bg-[#f7f4ee] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-[#0c3c3c]">How a direction becomes a plan</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {guidanceSteps.map((item) => (
              <li key={item.step} className="rounded-2xl bg-white p-5">
                <p className="text-sm font-bold text-[#c6a15a]">{item.step}</p>
                <h3 className="mt-2 text-lg font-bold text-[#0c3c3c]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4d5f5a]">{item.copy}</p>
              </li>
            ))}
          </ol>
          <LinkButton href="/contact" className="mt-6 h-11 rounded-full px-4">
            Ask about a study direction
          </LinkButton>
        </div>
      </section>
    </>
  );
}
