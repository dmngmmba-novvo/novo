import Image from "next/image";
import Link from "next/link";
import { CountryRibbon } from "@/components/country-ribbon";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { HomeMotion } from "@/components/motion/home-motion";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { LinkButton } from "@/components/link-button";
import { PathFinder } from "@/components/path-finder";
import { FaqShowcase, homeFaqs } from "@/components/faq-showcase";
import { ProgramExplorer } from "@/components/program-explorer";
import { tabCountries } from "@/lib/countries";
import { addOnServices, servicesOffered, site, usps, workflow } from "@/lib/content";

const heroPlaces = [
  { src: "/images/destinations/united-states.png", name: "USA", href: "/study-abroad/usa", alt: "A study destination view associated with the United States" },
  { src: "/images/destinations/germany.png", name: "Germany", href: "/study-abroad/germany", alt: "A study destination view associated with Germany" },
];

const destinations = [
  { src: "/images/destinations/united-kingdom.png", name: "United Kingdom", href: "/study-abroad/uk", alt: "London skyline along the Thames" },
  { src: "/images/destinations/canada.png", name: "Canada", href: "/study-abroad/canada", alt: "Toronto skyline" },
  { src: "/images/destinations/australia.png", name: "Australia", href: "/study-abroad/australia", alt: "Sydney harbour at dusk" },
  { src: "/images/destinations/germany.png", name: "Germany", href: "/study-abroad/germany", alt: "Brandenburg Gate in Berlin" },
];

const journey = [
  {
    src: "/images/scenes/counselling.jpg",
    title: "Career Architect",
    copy: "A conversation about strengths, subjects, and the direction that fits.",
    alt: "A counselling conversation about study direction",
    href: "/career-counselling",
  },
  {
    src: "/images/scenes/ielts-study.jpg",
    title: "IELTS online",
    copy: "Preparation planned around the score the chosen universities ask for.",
    alt: "A student studying for an English language test",
    href: "/ielts",
  },
  {
    src: "/images/scenes/medical-path.jpg",
    title: "Medical admissions",
    copy: "Guidance for medical study in India and abroad, with recognition discussed first.",
    alt: "A medical study setting used for admissions guidance",
    href: "/mbbs-abroad",
  },
  {
    src: "/images/scenes/departure.jpg",
    title: "Travel and arrival",
    copy: "Ticket booking and a first stay abroad, once the admission plan is ready.",
    alt: "Travel preparation before departure for study",
    href: "/services",
  },
];

const values = [
  ["Clarity", "Complex choices are explained in plain language."],
  ["Personalisation", "Each student has a different journey, budget, and set of constraints."],
  ["Knowledge", "Decisions should rest on authentic, documented information."],
  ["Growth", "Learning continues after the first qualification."],
  ["Integrity", "Advice is communicated realistically, including what cannot be promised."],
  ["Connection", "Students, families, institutions, and communities stay part of the plan."],
];

const promises = [
  ["01", "Counselling first", "Strengths and direction are discussed before a country is treated as the answer."],
  ["02", "A named shortlist", "Destinations are compared with the universities currently listed for each country."],
  ["03", "Support after the offer", "Loans, tickets, and a first stay abroad stay part of the same conversation."],
];

export default function HomePage() {
  const [featured, ...restServices] = servicesOffered;

  return (
    <HomeMotion>
      <section className="relative overflow-hidden bg-[#0c3c3c] text-white">
        <div className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-[#d4b06a]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 size-80 rounded-full bg-[#1f6b5c]/40 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
          <div>
            <p className="hero-kicker inline-flex rounded-full border border-[#d4b06a]/40 bg-[#d4b06a]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#f0d7a4]">
              Study abroad · Career architect · Admissions
            </p>
            <h1 className="hero-title mt-5 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl">
              Discover Potential.
              <br />
              Design Careers.
              <br />
              Create Global Opportunities.
            </h1>
            <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              NovvoEduversity helps students compare destinations, prepare for IELTS online, and move
              from counselling to admission, travel, and arrival support.
            </p>
            <div className="hero-actions mt-7 flex flex-wrap gap-3">
              <LinkButton href="/contact" className="h-12 rounded-full bg-[#d4b06a] px-5 text-base text-[#0c3c3c] hover:bg-[#d4b06a]/90">
                Start an enquiry
              </LinkButton>
              <LinkButton href="/study-abroad" variant="outline" className="h-12 rounded-full border-white/30 bg-white/5 px-5 text-base text-white hover:bg-white/10 hover:text-white">
                Study abroad
              </LinkButton>
              <LinkButton href="/services" variant="outline" className="h-12 rounded-full border-white/30 bg-white/5 px-5 text-base text-white hover:bg-white/10 hover:text-white">
                See services
              </LinkButton>
            </div>
            <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#d4b06a]/25 bg-white/[0.04] md:grid-cols-5">
              {[
                ["41", "Destinations", "41+", "+"],
                ["1000", "Universities listed", "1,000+", "+"],
                ["25", "Years of guidance", "25+", "+"],
                ["5", "Students guided", "5k+", "k+"],
                ["", "IELTS preparation", "Online", ""],
              ].map(([count, label, finalText, suffix], index) => (
                <div
                  key={label}
                  className={`hero-stat flex min-h-[6.25rem] flex-col justify-center px-4 py-4 ${
                    index > 0 ? "border-t border-white/10 md:border-t-0 md:border-l" : ""
                  } ${index === 1 ? "border-l border-t-0 border-white/10 md:border-l" : ""} ${
                    index === 3 ? "border-l border-white/10" : ""
                  } ${index === 4 ? "col-span-2 border-t border-white/10 md:col-span-1 md:border-t-0 md:border-l" : ""}`}
                >
                  <dd
                    className="text-[1.7rem] font-semibold leading-none tracking-tight text-[#f0d7a4]"
                    data-count={count || undefined}
                    data-suffix={suffix || undefined}
                    data-final={finalText}
                  >
                    {finalText}
                  </dd>
                  <dt className="mt-2 min-h-8 text-[11px] font-medium uppercase leading-4 tracking-[0.12em] text-white/70">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative pb-6">
            <div className="hero-photo relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/scenes/hero-campus.jpg"
                alt="Students walking together across a university campus"
                fill
                priority
                className="hero-photo-img object-cover object-center"
                sizes="(min-width: 1024px) 42vw, 90vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082828]/95 to-transparent p-5 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-[#d4b06a]">Study abroad</p>
                <p className="mt-1 text-2xl font-bold">A clearer path from counselling to campus.</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {heroPlaces.map((place) => (
                <Link key={place.name} href={place.href} className="hero-float group relative h-24 overflow-hidden rounded-2xl">
                  <Image src={place.src} alt={place.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="220px" />
                  <span className="absolute inset-x-0 bottom-0 bg-[#082828]/70 px-3 py-1.5 text-sm font-semibold">{place.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CountryRibbon />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <PathFinder />
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href="/planner" className="h-11 rounded-full px-4">
            Open the study planner
          </LinkButton>
          <Link href="/planner" className="inline-flex h-11 items-center text-sm font-semibold text-primary hover:underline">
            Compare countries, estimate costs, and save a shortlist
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Destinations</p>
            <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">A few places families compare first.</h2>
          </div>
          <Link href="/study-abroad" className="rise text-sm font-semibold text-primary hover:underline">
            Open every country
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
          {destinations.map((place, index) => (
            <Link
              key={place.name}
              href={place.href}
              className={`dest-tile lift relative overflow-hidden ${index === 0 ? "min-h-72 md:col-span-2 md:row-span-2" : "min-h-36"}`}
            >
              <Image src={place.src} alt={place.alt} fill className="motion-photo object-cover" sizes={index === 0 ? "50vw" : "25vw"} />
              <span className="absolute inset-0 bg-gradient-to-t from-[#082828]/85 to-transparent" />
              <span className="absolute bottom-4 left-4 text-xl font-bold text-white">{place.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Study directions</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Start with the subject, then choose the route.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Filter by interest to see who a direction suits and what to prepare before counselling.
            </p>
          </div>
          <Link href="/programs" className="text-sm font-semibold text-primary hover:underline">
            See every direction
          </Link>
        </div>
        <div className="mt-6">
          <ProgramExplorer limit={6} />
        </div>
      </section>

      <section className="bg-[#f6f3ec] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
          <h2 className="rise mt-2 max-w-2xl text-3xl tracking-tight sm:text-4xl">Guidance for the decision in front of you.</h2>
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Link href={featured.href} className="lift group relative min-h-[28rem] overflow-hidden rounded-[1.8rem]">
              <Image src={featured.image} alt={featured.alt} fill className="motion-photo object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#082828]/90 via-[#082828]/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Start here</span>
                <span className="mt-2 block text-3xl font-bold">{featured.title}</span>
                <span className="mt-2 block max-w-md text-sm leading-6 text-white/85">{featured.copy}</span>
              </span>
            </Link>
            <div className="flex flex-col justify-center">
              {restServices.map((service, index) => (
                <Link key={service.title} href={service.href} className="lift flex items-center gap-4 border-b border-[#e0d8c8] py-4">
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="80px" />
                  </span>
                  <span>
                    <span className="text-xs font-bold text-[#c6a15a]">0{index + 2}</span>
                    <span className="block text-lg font-bold text-[#0c3c3c]">{service.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">{service.copy}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 border-t border-[#e0d8c8] pt-8 md:grid-cols-3">
            {addOnServices.map((service) => (
              <Link key={service.title} href={service.href} className="lift group">
                <span className="relative block h-40 overflow-hidden rounded-[1.4rem]">
                  <Image src={service.image} alt={service.alt} fill className="motion-photo object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </span>
                <span className="mt-3 block text-lg font-bold text-[#0c3c3c]">{service.title}</span>
                <span className="mt-1 block text-sm leading-6 text-[#6d5224]">{service.copy}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-80 overflow-hidden rounded-[2rem]">
          <Image
            src="/images/scenes/library-study.jpg"
            alt="Students studying together in a library"
            fill
            className="motion-photo object-cover"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
        <div>
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">About NovvoEduversity</p>
          <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Discover yourself. Design your future. Go beyond boundaries.</h2>
          <p className="rise mt-3 text-sm leading-7 text-muted-foreground">
            NovvoEduversity is a career architecture, educational planning, and mentorship organisation established on 1 October 2022, with its head office in Panipat. Recommendations are built on documented information, and the first step is understanding the student before a course or country is chosen.
          </p>
          <LinkButton href="/about" variant="outline" className="rise mt-5 h-11 rounded-full px-4">
            Read about us
          </LinkButton>
          <dl className="mt-6 divide-y divide-[#e6e0d4]">
            {values.map(([title, copy]) => (
              <div key={title} className="rise grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold text-[#0c3c3c]">{title}</dt>
                <dd className="text-sm leading-6 text-muted-foreground">{copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#0c3c3c] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          {promises.map(([step, title, copy]) => (
            <article key={title} className="rise border-t border-[#d4b06a]/50 pt-4">
              <p className="text-sm font-bold text-[#d4b06a]">{step}</p>
              <h3 className="mt-2 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/75">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative min-h-[24rem] overflow-hidden">
        <Image
          src="/images/services/home-welcome.jpg"
          alt="Students celebrating together outside a university"
          fill
          className="motion-photo object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c3c3c]/92 via-[#0c3c3c]/55 to-transparent" />
        <div className="relative mx-auto flex min-h-[24rem] max-w-7xl flex-col justify-end px-4 py-12 text-white sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Start with a conversation</p>
          <h2 className="mt-2 max-w-xl text-3xl tracking-tight sm:text-4xl">A plan that fits the student, the course, and the country.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/85">
            Families can compare study abroad, India admissions, medical pathways, and online courses before any application starts.
          </p>
          <LinkButton href="/contact" className="mt-5 h-11 w-fit rounded-full bg-[#d4b06a] px-5 text-[#0c3c3c] hover:bg-[#d4b06a]/90">
            Book a first conversation
          </LinkButton>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">How support feels</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first conversation to departure.</h2>
        <div className="mt-8 space-y-8">
          {journey.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={`lift grid items-center gap-6 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>span:first-child]:order-2" : ""}`}
            >
              <span className="relative block min-h-56 overflow-hidden rounded-[1.6rem]">
                <Image src={item.src} alt={item.alt} fill className="motion-photo object-cover" sizes="(min-width: 768px) 46vw, 100vw" />
              </span>
              <span>
                <span className="text-sm font-bold text-[#c6a15a]">0{index + 1}</span>
                <span className="mt-1 block text-2xl font-bold text-[#0c3c3c]">{item.title}</span>
                <span className="mt-2 block max-w-md text-sm leading-6 text-muted-foreground">{item.copy}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our workflow</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first enquiry to arrival.</h2>
        <div className="journey-track relative mt-8">
          <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-[#e4efeb]">
            <div className="journey-progress h-full origin-left rounded-full bg-[#d4b06a]" />
          </div>
          <ol className="relative space-y-0 border-l border-[#d4b06a]/60 pl-6">
            {workflow.map((item) => (
              <li key={item.step} className="rise relative pb-8">
                <span className="absolute -left-[1.95rem] top-1 size-3 rounded-full bg-[#0c3c3c] ring-4 ring-[#fbfaf7]" />
                <p className="text-sm font-bold text-[#1f6b5c]">{item.step}</p>
                <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-16">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="relative min-h-72 overflow-hidden rounded-[1.6rem] lg:min-h-full">
            <Image
              src="/images/scenes/counselling.jpg"
              alt="A counsellor discussing study options with a student"
              fill
              className="motion-photo object-cover"
              sizes="(min-width: 1024px) 36vw, 100vw"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why choose NovvoEduversity</p>
            <h2 className="mt-2 max-w-xl text-3xl tracking-tight text-[#0c3c3c] sm:text-4xl">
              Your study abroad journey begins with a clear plan.
            </h2>
            <ol className="mt-6 divide-y divide-[#e4dccb] border-y border-[#e4dccb]">
              {usps.map((item, index) => (
                <li key={item.title} className="rise grid gap-2 py-4 sm:grid-cols-[2.75rem_1fr] sm:gap-3">
                  <span className="text-lg font-bold tracking-tight text-[#c6a15a]">0{index + 1}</span>
                  <span>
                    <span className="block text-lg font-bold leading-6 text-[#0c3c3c]">{item.title}</span>
                    <span className="mt-1 block max-w-2xl text-sm leading-6 text-muted-foreground">{item.copy}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">IELTS preparation online</p>
          <h2 className="mt-2 text-3xl tracking-tight">Prepare for the score your universities ask for.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            Online IELTS preparation sits beside the country shortlist, so practice follows the destination rather than a generic target.
          </p>
          <LinkButton href="/ielts" className="mt-5 h-11 rounded-full px-4">
            See IELTS preparation
          </LinkButton>
        </div>
        <div className="rounded-[2rem] bg-[#e4efeb] p-8">
          <p className="text-sm font-semibold text-[#1f6b5c]">Online sessions</p>
          <p className="mt-2 text-2xl font-bold text-[#0c3c3c]">Practice follows the score each university asks for.</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Bring the target course and any score already achieved. The preparation plan can then match that requirement.</p>
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <TestimonialSlider />
        </div>
      </section>

      <div className="pb-16">
        <FaqShowcase
          eyebrow="Common questions"
          title="What families usually ask first."
          copy="Open a question to read a short answer."
          items={homeFaqs}
        />
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Work with us</p>
          <h2 className="mt-2 text-3xl tracking-tight">Write to the team about a partnership or a role.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Send a note to{" "}
            <a className="font-semibold text-primary" href={`mailto:${site.workEmail}`}>
              {site.workEmail}
            </a>
            . Include your city, the work you do with students, and how you would like to work with NovvoEduversity.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative col-span-2 min-h-52 overflow-hidden rounded-[1.4rem] sm:min-h-60">
            <Image
              src="/images/partners/partnership-meeting.jpg"
              alt="Education professionals reviewing counselling notes together"
              fill
              className="motion-photo object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div className="relative min-h-36 overflow-hidden rounded-[1.2rem] sm:min-h-44">
            <Image
              src="/images/partners/partner-counselling.jpg"
              alt="A counsellor speaking with a student and a parent"
              fill
              className="motion-photo object-cover"
              sizes="(min-width: 1024px) 20vw, 50vw"
            />
          </div>
          <div className="relative min-h-36 overflow-hidden rounded-[1.2rem] sm:min-h-44">
            <Image
              src="/images/partners/partner-team.jpg"
              alt="An education team planning student support together"
              fill
              className="motion-photo object-cover"
              sizes="(min-width: 1024px) 20vw, 50vw"
            />
          </div>
        </div>
      </section>

      <EnquiryPanel
        image="/images/campus.jpg"
        alt="A university campus entrance"
        eyebrow="Enquiry form"
        title="Tell us what you want to study, and where."
        copy={`Call ${site.phone}, WhatsApp the same number, or email ${site.workEmail}. ${tabCountries.length} destinations appear in the countries list.`}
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
