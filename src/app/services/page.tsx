import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { addOnServices, servicesOffered, workflow } from "@/lib/content";
import { LinkButton } from "@/components/link-button";

export const metadata: Metadata = {
  title: "Services",
  description: "Career Architect, IELTS preparation, study abroad, India admissions, medical admissions, online courses, and add-on services.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
      <h1 className="page-enter mt-2 text-4xl tracking-tight sm:text-5xl">Support from counselling to arrival.</h1>
      <div className="mt-4">
        <LinkButton href="/programs" variant="outline" className="h-11 rounded-full px-4">
          Explore study directions
        </LinkButton>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {servicesOffered.map((service) => (
          <Link key={service.title} href={service.href} className="rise overflow-hidden rounded-2xl border border-border bg-white">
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
      <h2 className="mt-10 text-2xl font-bold">Add-on services</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {addOnServices.map((service) => (
          <Link key={service.title} href={service.href} className="overflow-hidden rounded-2xl bg-[#f4ead4]">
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
          <article key={title} className="rounded-2xl border border-border bg-white p-5">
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
          <li key={title} className="rounded-2xl bg-[#e4efeb] p-5">
            <p className="text-sm font-bold text-[#1f6b5c]">0{index + 1}</p>
            <h3 className="mt-1 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 text-2xl font-bold">Our workflow</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {workflow.map((item) => (
          <li key={item.step} className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm font-bold text-[#1f6b5c]">{item.step}</p>
            <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
