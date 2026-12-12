import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { medicalChecks, medicalDestinations } from "@/lib/booklet";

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
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="font-heading text-3xl">Domestic and overseas medical routes</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-heading text-2xl">Study in India</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Admission follows the NEET-UG rank and cut-off process, through government medical colleges and deemed or private universities. After internship, this route leads to practice rights in India.
            </p>
          </article>
          <article className="rounded-2xl bg-[#e4efeb] p-5">
            <h3 className="font-heading text-2xl">Study abroad</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Overseas applications usually consider NEET qualification and the high-school Biology score. Families should look for English-medium clinical training and confirm recognition against National Medical Commission norms.
            </p>
          </article>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          National Medical Commission guidance for a foreign medical course includes at least 54 months of study, a 12-month internship, and English as the medium of instruction. Licensing preparation later may involve NExT in India, USMLE for the United States, or PLAB or UKMLA for the United Kingdom.
        </p>
        <h3 className="mt-8 font-heading text-2xl">Checks before applying</h3>
        <ul className="mt-3 space-y-2">
          {medicalChecks.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6 text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
        <h3 className="mt-8 font-heading text-2xl">Destinations families often compare</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {medicalDestinations.map(([name, copy]) => (
            <article key={name} className="rounded-2xl border border-border bg-card p-4">
              <h4 className="font-semibold">{name}</h4>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Fees should be explained in full before a family decides. Direct payment to the university, and a clear hostel and food arrangement, should be confirmed for the chosen campus.
        </p>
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
