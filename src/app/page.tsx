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

const promises = [
  ["01", "Counselling first", "Strengths and direction are discussed before a country is treated as the answer."],
  ["02", "A named shortlist", "Destinations are compared with the universities currently listed for each country."],
  ["03", "Support after the offer", "Loans, tickets, and a first stay abroad stay part of the same conversation."],
];

export default function HomePage() {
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
            <h1 className="hero-title mt-5 text-4xl leading-[1.05] tracking-tight text-white sm:text-6xl">
              Choose the country, then the university that fits.
            </h1>
            <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              NovoEduversity helps students compare destinations, prepare for IELTS online, and move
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
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["52", "Destinations", "52", ""],
                ["1000", "Universities listed", "1,000+", "+"],
                ["25", "Years of guidance", "25+", "+"],
                ["", "IELTS preparation", "Online", ""],
              ].map(([count, label, finalText, suffix]) => (
                <div key={label} className="hero-stat rounded-2xl border border-white/10 bg-white/8 px-3 py-3">
                  <dt className="text-xs text-white/65">{label}</dt>
                  <dd
                    className="text-2xl font-bold text-[#f0d7a4]"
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
            <div className="absolute -inset-3 rounded-[2.2rem] border border-[#d4b06a]/30" aria-hidden />
            <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:aspect-[5/4] lg:aspect-[4/5]">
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
            <div className="hero-float absolute -left-2 bottom-0 hidden w-44 overflow-hidden rounded-2xl border-4 border-[#0c3c3c] shadow-xl sm:block">
              <div className="relative h-28">
                <Image src="/images/services/study-abroad-service.jpg" alt="Students walking on a university campus path" fill className="object-cover" sizes="176px" />
              </div>
            </div>
            <div className="hero-float absolute -right-1 top-8 hidden rounded-2xl bg-[#f7f4ee] px-4 py-3 text-[#0c3c3c] shadow-xl sm:block">
              <p className="text-xs text-[#6d5224]">Destinations</p>
              <p className="text-xl font-bold">52 countries</p>
            </div>
            <div className="hero-float absolute -right-2 bottom-6 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#0c3c3c] shadow-xl lg:block">
              <div className="relative h-24">
                <Image src="/images/services/ielts-prep.jpg" alt="A student studying for IELTS online" fill className="object-cover" sizes="144px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CountryRibbon />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Where to begin</p>
            <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Pick the support that matches the next step.</h2>
          </div>
          <Link href="/services" className="rise text-sm font-semibold text-primary hover:underline">
            See every service
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {servicesOffered.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="rise group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="relative block h-28 overflow-hidden">
                <Image src={service.image} alt={service.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="180px" />
              </span>
              <span className="block px-3 py-3 text-center text-sm font-semibold leading-5">{service.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="rise rounded-[1.6rem] border border-[#e6e0d4] bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">About NovoEduversity</p>
          <h2 className="mt-2 text-3xl tracking-tight">Discover yourself. Design your future. Go beyond boundaries.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            NovoEduversity is a career architecture, educational planning, and mentorship organisation established on 1 October 2022, with its head office in Panipat. Recommendations are built on documented information, and the first step is understanding the student before a course or country is chosen.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Clarity", "Complex choices are explained in plain language."],
              ["Personalisation", "Each student has a different journey, budget, and set of constraints."],
              ["Knowledge", "Decisions should rest on authentic, documented information."],
              ["Growth", "Learning continues after the first qualification."],
              ["Integrity", "Advice is communicated realistically, including what cannot be promised."],
              ["Connection", "Students, families, institutions, and communities stay part of the plan."],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-2xl bg-[#f7f4ee] p-4">
                <h3 className="font-bold text-[#0c3c3c]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {promises.map(([step, title, copy]) => (
            <article key={title} className="rise rounded-[1.4rem] border border-[#e6e0d4] bg-[#f7f4ee] p-5">
              <p className="text-sm font-bold text-[#c6a15a]">{step}</p>
              <h3 className="mt-2 text-xl font-bold text-[#0c3c3c]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rise relative overflow-hidden rounded-[2rem]">
          <div className="relative min-h-[20rem] sm:min-h-[24rem]">
            <Image
              src="/images/services/home-welcome.jpg"
              alt="Students celebrating together outside a university"
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 1200px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c3c3c]/92 via-[#0c3c3c]/58 to-transparent" />
            <div className="relative flex min-h-[20rem] max-w-xl flex-col justify-end p-6 text-white sm:min-h-[24rem] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Start with a conversation</p>
              <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">A plan that fits the student, the course, and the country.</h2>
              <p className="mt-3 text-sm leading-6 text-white/85">
                Families can compare study abroad, India admissions, medical pathways, and online courses before any application starts.
              </p>
              <LinkButton href="/contact" className="mt-5 h-11 w-fit rounded-full bg-[#d4b06a] px-5 text-[#0c3c3c] hover:bg-[#d4b06a]/90">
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
          {scenes.map((scene, index) => (
            <Link key={scene.title} href={scene.href} className="scene-card rise group overflow-hidden rounded-[1.4rem] border border-border bg-white shadow-sm transition-transform hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <Image src={scene.src} alt={scene.alt} fill className="scene-photo object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
                <span className="absolute left-3 top-3 rounded-full bg-[#d4b06a] px-2.5 py-1 text-xs font-bold text-[#0c3c3c]">0{index + 1}</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold">{scene.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{scene.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f6f3ec] py-16">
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
            {servicesOffered.map((service, index) => (
              <Link key={service.title} href={service.href} className="service-card rise group overflow-hidden rounded-[1.4rem] border border-border bg-white shadow-sm transition-transform hover:-translate-y-1">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c3c3c]/85 to-transparent p-4">
                    <p className="text-xs font-semibold text-[#d4b06a]">0{index + 1}</p>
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
              <Link key={service.title} href={service.href} className="rise group overflow-hidden rounded-[1.4rem] bg-white shadow-sm transition-transform hover:-translate-y-1">
                <div className="relative h-44 overflow-hidden">
                  <Image src={service.image} alt={service.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="bg-[#f4ead4] p-5">
                  <h4 className="text-lg font-bold text-[#0c3c3c]">{service.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-[#6d5224]">{service.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our workflow</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first enquiry to arrival.</h2>
        <div className="journey-track relative mt-8">
          <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-[#e4efeb]">
            <div className="journey-progress h-full origin-left rounded-full bg-[#d4b06a]" />
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {workflow.map((item) => (
              <li key={item.step} className="rise relative rounded-[1.4rem] border border-border bg-white p-5 shadow-sm">
                <p className="inline-flex size-10 items-center justify-center rounded-full bg-[#0c3c3c] text-sm font-bold text-[#d4b06a]">{item.step}</p>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#0c3c3c] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-72 overflow-hidden rounded-[1.6rem]">
            <Image src="/images/services/career-architect.jpg" alt="A counselling conversation about a study plan" fill className="object-cover" sizes="(min-width: 1024px) 32vw, 100vw" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Our USPs</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Why families start here.</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {usps.map((item, index) => (
                <article key={item.title} className="rise rounded-2xl border border-white/10 bg-white/8 p-5">
                  <p className="text-sm font-bold text-[#d4b06a]">0{index + 1}</p>
                  <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rise grid overflow-hidden rounded-[1.8rem] bg-[#e4efeb] shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-64">
            <Image src="/images/services/ielts-prep.jpg" alt="Online IELTS preparation at a study desk" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="p-6 sm:p-10">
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

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <TestimonialSlider />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Common questions</p>
        <h2 className="rise mt-2 text-3xl tracking-tight">What families usually ask first.</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {[
            ["When should planning start?", "Many families start 12 to 18 months before the intended intake, then check each university deadline."],
            ["Is a scholarship guaranteed?", "No. Scholarships depend on each provider's criteria and should be applied for only through official channels."],
            ["Can the team promise a visa?", "No. Guidance covers documents and preparation. Universities and governments make the decisions."],
            ["Who can join the first conversation?", "Parents are welcome. Bring mark sheets if you have them, a rough budget, and any countries or courses already under discussion."],
          ].map(([question, answer]) => (
            <article key={question} className="rise rounded-2xl border border-border bg-white p-5">
              <h3 className="text-lg font-bold">{question}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rise grid overflow-hidden rounded-[1.6rem] border border-border bg-white lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-52">
            <Image src="/images/services/online-courses.jpg" alt="A student attending an online course" fill className="object-cover" sizes="(min-width: 1024px) 30vw, 100vw" />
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
        <div className="rise overflow-hidden rounded-[1.6rem] bg-[#0c3c3c] text-white">
          <div className="relative h-52">
            <Image src="/images/services/india-admissions.jpg" alt="Students at a university campus entrance" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Enquiry form</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Tell us what you want to study, and where.</h2>
            <p className="mt-4 text-sm leading-7 text-white/80">
              Call {site.phone}, WhatsApp the same number, or email {site.workEmail}. {tabCountries.length} destinations
              appear in the countries list.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                {site.phone}
              </a>
              <a href={site.whatsapp} className="rounded-full bg-[#d4b06a] px-4 py-2 text-sm font-semibold text-[#0c3c3c]">
                WhatsApp the desk
              </a>
            </div>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </HomeMotion>
  );
}
