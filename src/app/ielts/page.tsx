import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "IELTS Preparation Online",
  description: "Online IELTS preparation from NovoEduversity, aligned with the score chosen universities ask for.",
};

export default function IeltsPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
        <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">IELTS preparation</p>
        <h1 className="page-enter mt-2 max-w-3xl text-4xl tracking-tight sm:text-5xl">
          Online preparation for the score your shortlist needs.
        </h1>
        <p className="page-enter mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          IELTS preparation is offered online. Practice is planned around the destination and the score
          the chosen universities ask for, with guidance while the student builds consistency.
        </p>
        </div>
        <div className="page-enter relative min-h-72 overflow-hidden rounded-[1.6rem]">
          <Image src="/images/scenes/ielts-study.jpg" alt="A student preparing for IELTS online" fill className="object-cover" sizes="(min-width: 1024px) 42vw, 100vw" priority />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Online sessions", "Preparation can continue while the country and university shortlist is being shaped."],
            ["Score target", "The target follows the universities under discussion, rather than one score for every student."],
            ["Alongside applications", "IELTS work sits with documents, essays, and the rest of the application file."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Ask for IELTS preparation</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the current level, the intended country, and the intake year.
          </p>
        </div>
        <EnquiryForm defaultInterest="IELTS Preparation" />
      </section>
    </>
  );
}
