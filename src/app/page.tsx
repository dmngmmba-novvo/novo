import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  Check,
  Compass,
  GraduationCap,
  Landmark,
  Languages,
  Plane,
  Stethoscope,
} from "lucide-react";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { HomeMotion } from "@/components/motion/home-motion";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { LinkButton } from "@/components/link-button";
import { FaqShowcase, homeFaqs } from "@/components/faq-showcase";
import { tabCountries } from "@/lib/countries";
import { aboutPillars, addOnServices, consultancyOffers, qualityMarks, quickStarts, site } from "@/lib/content";

const quickIcons = [BookOpen, Building2, Plane];
const offerIcons = [GraduationCap, Compass, Languages, Landmark, Building2, Stethoscope];

const focusCountries = [
  {
    name: "Canada",
    href: "/study-abroad/canada",
    src: "/images/destinations/canada.jpg",
    alt: "Toronto skyline, Canada",
  },
  {
    name: "Australia",
    href: "/study-abroad/australia",
    src: "/images/destinations/australia.jpg",
    alt: "Sydney harbour at dusk, Australia",
  },
  {
    name: "United Kingdom",
    href: "/study-abroad/uk",
    src: "/images/destinations/united-kingdom.jpg",
    alt: "London skyline along the Thames",
  },
  {
    name: "New Zealand",
    href: "/study-abroad/new-zealand",
    src: "/images/destinations/new-zealand.jpg",
    alt: "A New Zealand study destination view",
  },
  {
    name: "United States",
    href: "/study-abroad/usa",
    src: "/images/destinations/united-states.jpg",
    alt: "New York skyline, United States",
  },
];

const stats = [
  ["41", "Destinations", "41+", "+"],
  ["1000", "Universities listed", "1,000+", "+"],
  ["5", "Students guided", "5k+", "k+"],
  ["", "IELTS preparation", "Online", ""],
] as const;

export default function HomePage() {
  return (
    <HomeMotion>
      <section className="relative overflow-hidden bg-[#0c3c3c] text-white">
        <div className="pointer-events-none absolute -left-16 top-0 size-72 rounded-full bg-[#d4b06a]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 size-80 rounded-full bg-[#1f6b5c]/50 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-16">
          <div>
            <p className="hero-kicker inline-flex rounded-full border border-[#d4b06a]/40 bg-[#d4b06a]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#f0d7a4]">
              Study abroad consultants · Panipat
            </p>
            <h1 className="hero-title mt-5 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl">
              Make your abroad education plans clearer.
            </h1>
            <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              NovvoEduversity helps students review courses, compare universities, prepare for IELTS, and move from an offer to visa papers, travel, and a first stay abroad.
            </p>
            <div className="hero-actions mt-7 flex flex-wrap gap-3">
              <LinkButton href="/contact" className="h-12 rounded-full bg-[#d4b06a] px-5 text-base text-[#0c3c3c] hover:bg-[#d4b06a]/90">
                Book a counselling call
              </LinkButton>
              <LinkButton href="/study-abroad" variant="outline" className="h-12 rounded-full border-white/30 bg-white/5 px-5 text-base text-white hover:bg-white/10 hover:text-white">
                Study destinations
              </LinkButton>
            </div>
          </div>
          <div className="hero-photo relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]">
            <Image
              src="/images/scenes/hero-campus.jpg"
              alt="Students walking together across a university campus"
              fill
              priority
              className="hero-photo-img object-cover object-center"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082828] from-35% via-[#082828]/80 to-transparent px-5 pb-5 pt-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f0d7a4]">One desk for the whole plan</p>
              <p className="mt-1 text-xl font-bold leading-snug sm:text-2xl">Course, campus, visa papers, and departure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-14 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {quickStarts.map((item, index) => {
            const Icon = quickIcons[index];
            return (
              <Link
                key={item.title}
                href={item.href}
                className="hero-float lift rounded-2xl border border-[#e6e0d4] bg-white p-5 shadow-[0_16px_40px_-24px_rgba(12,60,60,0.45)]"
              >
                <span className="grid size-12 place-items-center rounded-full bg-[#e4efeb] text-[#1f6b5c]">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="mt-4 block text-lg font-bold text-[#0c3c3c]">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">{item.copy}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rise relative min-h-80 overflow-hidden rounded-[2rem]">
            <Image
              src="/images/scenes/counselling.jpg"
              alt="A counsellor discussing study options with a student"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">About NovvoEduversity</p>
            <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">A study abroad desk for the decision in front of the family.</h2>
            <span className="draw-rule mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
            <p className="rise mt-4 text-sm leading-7 text-muted-foreground">
              NovvoEduversity is a career and admissions practice in Panipat, opened on 1 October 2022. The work is to help students choose a course and a campus with the facts written down: eligibility, fees, recognition, and what a visa file usually needs. Admission and visas are never promised.
            </p>
            <LinkButton href="/about" variant="outline" className="rise mt-5 h-11 rounded-full px-4">
              Read about us
            </LinkButton>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {aboutPillars.map((item) => (
            <article key={item.title} className="rise rounded-2xl border border-[#e6e0d4] bg-white p-5">
              <h3 className="text-lg font-bold text-[#0c3c3c]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f6f3ec] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">What we offer</p>
            <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Counselling that covers the whole study plan.</h2>
            <span className="draw-rule mx-auto mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {consultancyOffers.map((offer, index) => {
              const Icon = offerIcons[index];
              return (
                <Link key={offer.title} href={offer.href} className="rise lift rounded-2xl border border-[#e6e0d4] bg-white p-5">
                  <span className="grid size-11 place-items-center rounded-full bg-[#0c3c3c] text-[#f0d7a4]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="mt-4 block text-lg font-bold text-[#0c3c3c]">{offer.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{offer.copy}</span>
                  <span className="mt-3 block text-sm font-semibold text-[#1f6b5c]">Open this service</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="add-on-services" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Add-on services</p>
          <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Extra help once the study plan is underway.</h2>
          <span className="draw-rule mx-auto mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
          <p className="rise mt-3 text-sm leading-6 text-muted-foreground">
            Education loans, ticket booking, and a hostel or hotel for the first stay are add-ons. They sit beside counselling, not in place of it.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {addOnServices.map((service) => (
            <Link key={service.title} href={service.href} className="rise lift overflow-hidden rounded-2xl bg-[#f4ead4]">
              <span className="relative block h-44">
                <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
              </span>
              <span className="block p-5">
                <span className="block text-lg font-bold text-[#0c3c3c]">{service.title}</span>
                <span className="mt-2 block text-sm leading-6 text-[#6d5224]">{service.copy}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Study destinations</p>
          <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Countries families compare first.</h2>
          <span className="draw-rule mx-auto mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
          <p className="rise mt-3 text-sm leading-6 text-muted-foreground">
            Canada, Australia, the UK, New Zealand, and the USA sit beside a wider list of {tabCountries.length} destinations.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {focusCountries.map((place) => (
            <Link key={place.name} href={place.href} className="dest-tile lift group relative min-h-52 overflow-hidden rounded-2xl">
              <Image src={place.src} alt={place.alt} fill className="dest-photo object-cover" sizes="240px" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#082828]/85 to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 text-lg font-bold text-white">Study in {place.name}</span>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/study-abroad" className="text-sm font-semibold text-primary hover:underline">
            Open every country
          </Link>
        </div>
      </section>

      <section className="stat-band bg-[#0c3c3c] py-12 text-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 sm:px-6 md:grid-cols-4">
          {stats.map(([count, label, finalText, suffix]) => (
            <div key={label} className="hero-stat px-2 py-4 text-center">
              <dd
                className="text-4xl font-semibold tracking-tight text-[#f0d7a4]"
                aria-label={finalText}
                data-count={count || undefined}
                data-suffix={suffix || undefined}
                data-final={finalText}
              >
                {finalText}
              </dd>
              <dt className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-white/70">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Looking for a clear service?</p>
          <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Counselling you can follow from the first call.</h2>
          <span className="draw-rule mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
          <p className="rise mt-4 text-sm leading-7 text-muted-foreground">
            The Panipat desk keeps course choice, university shortlists, IELTS, loan papers, and departure on one plan. Call {site.phone} or write to {site.workEmail}.
          </p>
          <ul className="mt-5 space-y-3">
            {qualityMarks.map((item) => (
              <li key={item} className="rise flex gap-3 text-sm leading-6 text-[#142422]">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#e4efeb] text-[#1f6b5c]">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <LinkButton href="/contact" className="rise mt-6 h-11 rounded-full px-4">
            Start an enquiry
          </LinkButton>
        </div>
        <div className="rise relative min-h-80 overflow-hidden rounded-[2rem]">
          <Image
            src="/images/scenes/library-study.jpg"
            alt="Students studying together in a library"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <TestimonialSlider />
        </div>
      </section>

      <div className="py-8">
        <FaqShowcase
          eyebrow="Common questions"
          title="What families usually ask first."
          copy="Open a question to read a short answer."
          items={homeFaqs}
        />
      </div>

      <EnquiryPanel
        image="/images/campus.jpg"
        alt="A university campus entrance"
        eyebrow="Free first conversation"
        title="Tell us the course, the country, and where you are in school."
        copy={`Call ${site.phone}, WhatsApp the same number, or email ${site.workEmail}. ${tabCountries.length} destinations are listed for comparison.`}
      >
        <div className="flex flex-wrap gap-3">
          <a href={site.phoneHref} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
            {site.phone}
          </a>
          <a href={site.whatsapp} className="rounded-full bg-[#d4b06a] px-4 py-2 text-sm font-semibold text-[#0c3c3c]">
            WhatsApp the desk
          </a>
        </div>
      </EnquiryPanel>
    </HomeMotion>
  );
}
