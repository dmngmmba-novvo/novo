import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { domesticRoutes } from "@/lib/booklet";

export const metadata: Metadata = {
  title: "Indian campus and online courses",
  description:
    "Indian campus and online degree guidance from NovoEduversity for recognised private, deemed, and online university programmes.",
};

const programmes = [
  ["Campus degrees", "Support for recognised private and deemed universities across North, Central, and South India."],
  ["Online and distance", "BBA, MBA, BCA, MCA, B.Com, and specialist postgraduate diplomas where a flexible format fits better."],
  ["Named pathways", "Families often compare programmes associated with universities such as Amity Online, NMIMS, Manipal, Chandigarh University, Jain, and UPES."],
  ["India-based global degrees", "Some students want an international curriculum without leaving India. Those options are reviewed case by case."],
];

export default function IndianCampusPage() {
  return (
    <>
      <PageHero
        kicker="Indian campus and online"
        title="A strong degree does not always mean leaving India."
        copy="Admissions guidance for campus study and online programmes, for students who want a recognised qualification closer to home or on a schedule that fits work."
        image="/images/campus.jpg"
        alt="Campus setting for Indian university pathways"
        interest="Indian campus or online"
      />
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-3 md:grid-cols-2">
          {programmes.map(([title, copy]) => (
            <article key={title} className="rise rounded-2xl border border-border bg-card p-5">
              <h2 className="font-heading text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">
          University recognition, fees, and intake dates should be confirmed for the year of
          application. The counselling conversation is the place to check a specific programme.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="font-heading text-3xl">Admissions routes in India</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          A degree can open an interview. Applied skills still shape the career. Counselling can compare campus admission with the entrance route the student is preparing for.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {domesticRoutes.map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
        <article className="mt-4 rounded-2xl bg-[#f4ead4] p-5">
          <h3 className="font-heading text-2xl">Online and executive study</h3>
          <p className="mt-2 text-sm leading-6">
            Working professionals who want to continue earning can compare UGC-DEB approved online MBA, MCA, and data science degrees from Indian universities, along with executive micro-credentials.
          </p>
        </article>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-4xl">Compare campus options</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share the course family, preferred cities, and whether online study is acceptable.
          </p>
        </div>
        <EnquiryForm defaultInterest="Indian campus or online" />
      </section>
    </>
  );
}
