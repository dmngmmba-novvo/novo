import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { addOnServices, consultancyOffers, servicesOffered, workflow } from "@/lib/content";
import { LinkButton } from "@/components/link-button";

export const metadata: Metadata = {
  title: "Services",
  description: "Admission guidance, university selection, IELTS, education loans, student visa papers, and pre-departure support.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">What we offer</p>
      <h1 className="page-enter mt-2 text-4xl tracking-tight sm:text-5xl">Study consulting, from the course to departure.</h1>
      <p className="page-enter mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        Admission guidance, university shortlists, IELTS, and visa papers stay on one desk in Panipat. Education loans, tickets, and a first stay are add-on services.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {consultancyOffers.map((offer) => (
          <Link key={offer.title} href={offer.href} className="rise lift rounded-2xl border border-border bg-white p-5">
            <h2 className="text-lg font-bold">{offer.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{offer.copy}</p>
          </Link>
        ))}
      </div>
      <div className="mt-4">
        <LinkButton href="/programs" variant="outline" className="h-11 rounded-full px-4">
          Explore study directions
        </LinkButton>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {servicesOffered.map((service) => (
          <Link key={service.title} href={service.href} className="rise lift overflow-hidden rounded-2xl border border-border bg-white">
            <div className="relative h-44">
              <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold">{service.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.copy}</p>
            </div>
          </Link>
        ))}
      </div>
      <h2 id="add-on-services" className="mt-12 scroll-mt-28 text-2xl font-bold">
        Add-on services
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        These three sit beside the main counselling. Families can ask for them once the course and campus plan is underway.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {addOnServices.map((service) => (
          <Link key={service.title} href={service.href} className="rise lift overflow-hidden rounded-2xl bg-[#f4ead4]">
            <div className="relative h-40">
              <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6">{service.copy}</p>
            </div>
          </Link>
        ))}
      </div>
      <h2 className="mt-10 text-2xl font-bold">How guidance is organised</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["Career architecture", "Understand potential, interests, aptitude, and aspirations before choosing an educational pathway."],
          ["Educational planning", "Compare courses, universities, countries, and learning formats using documented information."],
          ["Mentorship", "Help students, parents, and professionals work through academic and career decisions."],
          ["Global opportunity", "Connect families with international universities, Indian institutions, medical education, and digital skills."],
        ].map(([title, copy]) => (
          <article key={title} className="rise rounded-2xl border border-border bg-white p-5">
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </article>
        ))}
      </div>
      <ol className="mt-6 grid gap-3 md:grid-cols-4">
        {[
          ["Discover", "Understand interests, aspirations, academic background, and priorities."],
          ["Explore", "Identify suitable courses, institutions, countries, and learning formats."],
          ["Plan", "Compare eligibility, costs, entry requirements, timelines, and longer-term considerations."],
          ["Move forward", "Support the next steps for the services agreed and the pathway chosen."],
        ].map(([title, copy], index) => (
          <li key={title} className="rise rounded-2xl bg-[#e4efeb] p-5">
            <p className="text-sm font-bold text-[#1f6b5c]">0{index + 1}</p>
            <h3 className="mt-1 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </li>
        ))}
      </ol>

      <h2 id="visa-services" className="mt-12 scroll-mt-28 text-2xl font-bold">
        Visa guidance
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
        A student visa is permission from a country, not a letter from a consultant. Each destination asks for its own set of papers. Families usually need a passport, an offer or acceptance from the university, proof of funds, photographs, and an English score such as IELTS where the country or campus requires one. Health insurance or a medical report can also apply. NovvoEduversity helps assemble those papers alongside the application and explains what the embassy or high commission still decides. A visa is never promised.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {["United Kingdom", "Canada", "Australia", "United States", "New Zealand", "Germany"].map((name) => (
          <li key={name} className="rise rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold">
            {name} student visa papers
          </li>
        ))}
      </ul>

      <h2 id="pre-departure" className="mt-12 scroll-mt-28 text-2xl font-bold">
        Pre-departure session
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
        Once the admission plan is ready, the same desk can brief the student on tickets, a hostel or hotel for the first weeks, what to carry, and the usual airport, immigration, and landing steps. Ticket booking and a first stay are arranged only when the family asks for them.
      </p>

      <h2 className="mt-10 text-2xl font-bold">Our workflow</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {workflow.map((item) => (
          <li key={item.step} className="rise rounded-2xl border border-border bg-white p-5">
            <p className="text-sm font-bold text-[#1f6b5c]">{item.step}</p>
            <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
