import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { addOnServices, servicesOffered, workflow } from "@/lib/content";

const images: Record<string, string> = {
  "Career Architect": "/images/scenes/counselling.jpg",
  "IELTS Preparation": "/images/scenes/ielts-study.jpg",
  "Study Abroad": "/images/scenes/hero-campus.jpg",
  "India Admissions": "/images/scenes/library-study.jpg",
  "Medical Admissions": "/images/scenes/medical-path.jpg",
  "Online Courses": "/images/campus.jpg",
};

export const metadata: Metadata = {
  title: "Services",
  description: "Career Architect, IELTS preparation, study abroad, India admissions, medical admissions, online courses, and add-on services.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
      <h1 className="page-enter mt-2 text-4xl tracking-tight sm:text-5xl">Support from counselling to arrival.</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {servicesOffered.map((service) => (
          <Link key={service.title} href={service.href} className="rise overflow-hidden rounded-2xl border border-border bg-white">
            <div className="relative h-40">
              <Image src={images[service.title]} alt="" fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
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
          <article key={service.title} className="rounded-2xl bg-[#ffe7c9] p-5">
            <h3 className="text-lg font-bold">{service.title}</h3>
            <p className="mt-2 text-sm leading-6">{service.copy}</p>
          </article>
        ))}
      </div>
      <h2 className="mt-10 text-2xl font-bold">Our workflow</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {workflow.map((item) => (
          <li key={item.step} className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm font-bold text-[#ff6a56]">{item.step}</p>
            <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
