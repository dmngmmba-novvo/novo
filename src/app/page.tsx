import Image from "next/image";
import Link from "next/link";
import { CountryRibbon } from "@/components/country-ribbon";
import { EnquiryForm } from "@/components/enquiry-form";
import { HomeMotion } from "@/components/motion/home-motion";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { LinkButton } from "@/components/link-button";
import { tabCountries } from "@/lib/countries";
import { addOnServices, servicesOffered, site, usps, workflow } from "@/lib/content";

const scenes = [
  {
    src: "/images/services/career-architect.jpg",
    title: "Career Architect",
    copy: "A conversation about strengths, subjects, and the direction that fits.",
    alt: "A counsellor reviewing a study plan with a student",
    href: "/career-counselling",
  },
  {
    src: "/images/services/ielts-prep.jpg",
    title: "IELTS online",
    copy: "Preparation planned around the score the chosen universities ask for.",
    alt: "A student preparing for IELTS with headphones and a notebook",
    href: "/ielts",
  },
  {
    src: "/images/services/medical-admissions.jpg",
    title: "Medical admissions",
    copy: "Guidance for medical study in India and abroad, with recognition discussed first.",
    alt: "Medical students walking through a university hospital corridor",
    href: "/mbbs-abroad",
  },
  {
    src: "/images/services/ticket-booking.jpg",
    title: "Travel and arrival",
    copy: "Ticket booking and a first stay abroad, once the admission plan is ready.",
    alt: "A student with a suitcase ready for departure",
    href: "/services",
  },
];

export default function HomePage() {
  return (
    <HomeMotion>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f4f7ff_0%,#ffffff_72%)]">
        <div className="pointer-events-none absolute -left-16 top-10 size-56 rounded-full bg-[#fdaf4d]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 top-24 size-64 rounded-full bg-[#226cf5]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 size-40 rounded-full bg-[#ff6a56]/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
          <div>
            <p className="hero-kicker inline-flex rounded-full bg-[#ffe7c9] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9a5b10]">
              Study abroad · Career architect · Admissions
            </p>
            <h1 className="hero-title mt-5 text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Choose the country, then the university that fits.
            </h1>
            <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              NovoEduversity helps students compare destinations, prepare for IELTS online, and move
              from counselling to admission, travel, and arrival support.
            </p>
            <div className="hero-actions mt-7 flex flex-wrap gap-3">
              <LinkButton href="/contact" className="h-12 rounded-full bg-[#ff6a56] px-5 text-base text-white hover:bg-[#ff6a56]/90">
                Start an enquiry
              </LinkButton>
              <LinkButton href="/study-abroad" variant="outline" className="h-12 rounded-full px-5 text-base">
                Study abroad
              </LinkButton>
              <LinkButton href="/services" variant="outline" className="h-12 rounded-full px-5 text-base">
                See services
              </LinkButton>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["52", "Destinations", "52", ""],
                ["1000", "Universities listed", "1,000+", "+"],
                ["25", "Years of guidance", "25+", "+"],
                ["", "IELTS preparation", "Online", ""],
              ].map(([count, label, finalText, suffix]) => (
                <div key={label} className="hero-stat rounded-2xl border border-white bg-white/90 px-3 py-3 shadow-sm">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd
                    className="text-2xl font-bold text-primary"
                    data-count={count || undefined}
                    data-suffix={suffix || undefined}
                    data-final={finalText}
                  >
                    {finalText}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative pb-8 pr-2 sm:pb-10">
            <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(22,58,138,0.7)] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/scenes/hero-campus.jpg"
                alt="Students walking together across a university campus"
                fill
                priority
                className="hero-photo-img object-cover object-center"
                sizes="(min-width: 1024px) 42vw, 90vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#163a8a]/90 to-transparent p-5 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-[#fdaf4d]">Study abroad</p>
                <p className="mt-1 text-2xl font-bold">A clearer path from counselling to campus.</p>
              </div>
            </div>
            <div className="hero-float absolute -left-2 bottom-0 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block">
              <div className="relative h-28">
                <Image src="/images/services/study-abroad-service.jpg" alt="Students walking on a university campus path" fill className="object-cover" sizes="176px" />
              </div>
            </div>
            <div className="hero-float absolute -right-1 top-8 hidden rounded-2xl bg-white px-4 py-3 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">Destinations</p>
              <p className="text-xl font-bold text-primary">52 countries</p>
            </div>
            <div className="hero-float absolute -right-2 bottom-6 hidden w-36 overflow-hidden rounded-2xl border-4 border-white shadow-xl lg:block">
              <div className="relative h-24">
                <Image src="/images/services/ielts-prep.jpg" alt="A student studying for IELTS online" fill className="object-cover" sizes="144px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CountryRibbon />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {servicesOffered.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="rise group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="relative block h-24 overflow-hidden">
                <Image src={service.image} alt={service.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="180px" />
              </span>
              <span className="block px-3 py-3 text-center text-sm font-semibold leading-5">{service.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise relative overflow-hidden rounded-[2rem]">
          <div className="relative min-h-[18rem] sm:min-h-[22rem]">
            <Image
              src="/images/services/home-welcome.jpg"
              alt="Students celebrating together outside a university"
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 1200px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#163a8a]/90 via-[#163a8a]/55 to-transparent" />
            <div className="relative flex min-h-[18rem] max-w-xl flex-col justify-end p-6 text-white sm:min-h-[22rem] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdaf4d]">Start with a conversation</p>
              <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">A plan that fits the student, the course, and the country.</h2>
              <p className="mt-3 text-sm leading-6 text-white/85">
                Families can compare study abroad, India admissions, medical pathways, and online courses before any application starts.
              </p>
              <LinkButton href="/contact" className="mt-5 h-11 w-fit rounded-full bg-[#ff6a56] px-5 text-white hover:bg-[#ff6a56]/90">
                Book a first conversation
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">How support feels</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first conversation to departure.</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scenes.map((scene) => (
            <Link key={scene.title} href={scene.href} className="scene-card rise overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-transform hover:-translate-y-1">
              <div className="relative h-44 overflow-hidden">
                <Image src={scene.src} alt={scene.alt} fill className="scene-photo object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold">{scene.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{scene.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f4f7ff] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
              <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Guidance for the decision in front of you.</h2>
            </div>
            <Link href="/services" className="rise text-sm font-semibold text-primary hover:underline">
              See every service
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service) => (
              <Link key={service.title} href={service.href} className="service-card rise group overflow-hidden rounded-[1.4rem] border border-border bg-white shadow-sm transition-transform hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#163a8a]/80 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm leading-6 text-muted-foreground">{service.copy}</p>
                  <p className="mt-3 text-sm font-semibold text-primary">Open this service</p>
                </div>
              </Link>
            ))}
          </div>
          <h3 className="rise mt-10 text-2xl font-bold">Add-on services</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {addOnServices.map((service) => (
              <Link key={service.title} href={service.href} className="rise group overflow-hidden rounded-[1.4rem] bg-[#ffe7c9] shadow-sm transition-transform hover:-translate-y-1">
                <div className="relative h-40 overflow-hidden">
                  <Image src={service.image} alt={service.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold">{service.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-[#6a4310]">{service.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our workflow</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first enquiry to arrival.</h2>
        <div className="journey-track relative mt-6">
          <div className="mb-4 h-1 overflow-hidden rounded-full bg-[#dbe8ff]">
            <div className="journey-progress h-full origin-left rounded-full bg-[#ff6a56]" />
          </div>
          <ol className="grid gap-3 md:grid-cols-3">
            {workflow.map((item) => (
              <li key={item.step} className="rise rounded-2xl border border-border bg-white p-5 shadow-sm">
                <p className="inline-flex rounded-full bg-[#ffdcd8] px-2.5 py-1 text-sm font-bold text-[#ff6a56]">{item.step}</p>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#163a8a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdaf4d]">Our USPs</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Why families start here.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {usps.map((item, index) => (
              <article key={item.title} className="rise rounded-2xl bg-white/10 p-5">
                <p className="text-sm font-bold text-[#fdaf4d]">0{index + 1}</p>
                <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rise grid overflow-hidden rounded-[1.6rem] bg-[#dbe8ff] shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-56">
            <Image src="/images/services/ielts-prep.jpg" alt="Online IELTS preparation at a study desk" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">IELTS preparation online</p>
            <h2 className="mt-2 text-3xl tracking-tight">Prepare for the score your universities ask for.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Online IELTS preparation sits beside the country shortlist, so practice follows the destination rather than a generic target.
            </p>
            <LinkButton href="/ielts" className="mt-5 h-11 rounded-full px-4">
              See IELTS preparation
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise">
          <TestimonialSlider />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise grid overflow-hidden rounded-[1.6rem] border border-border bg-white lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-48">
            <Image src="/images/services/career-architect.jpg" alt="A counselling conversation about a study plan" fill className="object-cover" sizes="(min-width: 1024px) 30vw, 100vw" />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Work with us</p>
            <h2 className="mt-2 text-3xl tracking-tight">Write to the team about a partnership or a role.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Send a note to{" "}
              <a className="font-semibold text-primary" href={`mailto:${site.workEmail}`}>
                {site.workEmail}
              </a>
              . Include your city, the work you do with students, and how you would like to work with NovoEduversity.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div className="rise overflow-hidden rounded-[1.6rem] bg-[#163a8a] text-white">
          <div className="relative h-44">
            <Image src="/images/services/india-admissions.jpg" alt="Students at a university campus entrance" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdaf4d]">Enquiry form</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Tell us what you want to study, and where.</h2>
            <p className="mt-4 text-sm leading-7 text-white/80">
              Call {site.phone}, WhatsApp the same number, or email {site.workEmail}. {tabCountries.length} destinations
              appear in the countries list.
            </p>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </HomeMotion>
  );
}
