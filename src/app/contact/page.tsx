import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a counselling or admissions conversation with NovoEduversity in Panipat.",
};

const allowed = [
  "Career counselling",
  "Study abroad",
  "MBBS abroad",
  "Indian campus or online",
  "Test series",
  "Franchise",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const params = await searchParams;
  const interest = params.interest && allowed.includes(params.interest) ? params.interest : undefined;

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Contact</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight sm:text-6xl">
          Book the conversation.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Reach the Panipat office for career counselling, study abroad, MBBS abroad, Indian campus
          options, test series access, or a franchise discussion.
        </p>
        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Phone</dt>
            <dd>
              <a className="text-lg font-medium text-primary" href={site.phoneHref}>
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">WhatsApp</dt>
            <dd>
              <a className="font-medium text-primary" href={site.whatsapp}>
                Message the admissions desk
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a className="font-medium text-primary" href={`mailto:${site.admissionsEmail}`}>
                {site.admissionsEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Office</dt>
            <dd className="max-w-sm leading-6">{site.address}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Hours</dt>
            <dd>{site.hours}</dd>
          </div>
        </dl>
      </div>
      <EnquiryForm defaultInterest={interest} />
    </section>
  );
}
