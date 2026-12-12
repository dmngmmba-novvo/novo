import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a counselling or admissions conversation with NovoEduversity in Panipat.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
      <div className="page-enter">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Contact</p>
        <h1 className="mt-2 text-4xl tracking-tight sm:text-5xl">
          Book the conversation.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Reach the Panipat office for career architecture, IELTS preparation, study abroad, India
          admissions, medical admissions, online courses, or an add-on service.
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
            <dt className="text-muted-foreground">Work with us</dt>
            <dd>
              <a className="font-medium text-primary" href={`mailto:${site.workEmail}`}>
                {site.workEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">LinkedIn</dt>
            <dd>
              <a className="font-medium text-primary" href={site.linkedin}>
                Novo Eduversity on LinkedIn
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
      <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-muted" role="status" aria-label="Loading form" />}>
        <ContactForm />
      </Suspense>
    </section>
  );
}
