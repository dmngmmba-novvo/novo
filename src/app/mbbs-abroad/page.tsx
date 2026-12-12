import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "MBBS abroad",
  description:
    "MBBS abroad counselling from NovoEduversity, covering recognised medical universities, fees, clinical training, visas, and arrival support.",
};

export default function MbbsPage() {
  return (
    <>
      <PageHero
        kicker="MBBS abroad"
        title="Medical study abroad, with the hard questions asked first."
        copy="Guidance for families considering foreign medical universities, with attention to recognition, fees, clinical infrastructure, and the support a student needs after arrival."
        image="/images/medical-admission.jpg"
        alt="Medical admissions counselling imagery"
        interest="MBBS abroad"
      />
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 sm:px-6 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem]">
          <Image
            src="/images/medical-happy.jpg"
            alt="Medical students supported through counselling"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <h2 className="font-heading text-3xl">What the counselling covers</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <li>University selection against recognition expectations, including National Medical Commission and WHO-aligned guidance families ask about.</li>
            <li>A clear look at fee structure, living costs, and what is included in clinical training.</li>
            <li>Application paperwork, visa processing, and a plan for the first weeks after arrival.</li>
            <li>An honest comparison with Indian medical seats when that is the better route.</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Admission is never promised on this page. Eligibility, licensing rules, and university
            offers change, and a counsellor should confirm the current position for the student&apos;s year.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-4xl">Discuss an MBBS plan</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Share NEET status if applicable, preferred countries, and the budget the family is working with.
          </p>
        </div>
        <EnquiryForm defaultInterest="MBBS abroad" />
      </section>
    </>
  );
}
