import type { Metadata } from "next";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Franchise",
  description:
    "Franchise conversations with NovvoEduversity for educators who want to offer career counselling and admissions guidance.",
};

export default function FranchisePage() {
  return (
    <>
      <PageHero
        kicker="Franchise"
        title="Bring this counselling practice closer to your city."
        copy="NovvoEduversity speaks with educators and local partners who want to offer career counselling, study abroad guidance, and related student services."
        image="/images/presence.jpg"
        alt="NovvoEduversity presence and partner conversation"
        interest="Franchise"
      />
      <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-12 sm:px-6 md:grid-cols-3">
        {[
          ["Who it suits", "Counsellors, coaching centres, and education entrepreneurs who already meet students and families."],
          ["What a conversation covers", "Territory, the services you want to offer, training, and how enquiries would be supported."],
          ["How to begin", `Send a franchise enquiry or call ${site.phone}. Terms are discussed directly; this page does not publish a fee.`],
        ].map(([title, copy]) => (
          <article key={title} className="rise rounded-2xl border border-border bg-card p-5">
            <h2 className="font-heading text-2xl">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </article>
        ))}
      </section>
      <EnquiryPanel
        image="/images/presence.jpg"
        alt="A learning space used for partnership conversations"
        eyebrow="Franchise"
        title="Start a franchise conversation"
        copy="Include your city, current work with students, and the services you hope to offer."
        defaultInterest="Franchise"
      />
    </>
  );
}
