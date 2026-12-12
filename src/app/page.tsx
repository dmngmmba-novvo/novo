import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Globe2, GraduationCap, Stethoscope } from "lucide-react";
import { CountryMarquee } from "@/components/country-marquee";
import { DestinationRail } from "@/components/destination-rail";
import { EnquiryForm } from "@/components/enquiry-form";
import { FaqList } from "@/components/faq-list";
import { HomeMotion } from "@/components/motion/home-motion";
import { PathFinder } from "@/components/path-finder";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { LinkButton } from "@/components/link-button";
import {
  afterOffer,
  audiences,
  destinations,
  documents,
  examSupport,
  firstVisit,
  journey,
  services,
  site,
  skills,
  stats,
} from "@/lib/content";

const icons = [Compass, Globe2, Stethoscope, GraduationCap];

const statMeta = [
  { count: 25, suffix: "+", final: "25+" },
  { count: 41, suffix: "+", final: "41+" },
  { count: 1000, suffix: "+", final: "1,000+" },
  { count: 50000, suffix: "", final: "50,000" },
];

export default function HomePage() {
  return (
    <HomeMotion>
      <section className="grain relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-8 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
          <div>
            <p className="hero-kicker inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-[0.16em] text-primary">
              <span className="size-1.5 rounded-full bg-gold" />
              Career counselling · Study abroad · Panipat
            </p>
            <h1 className="hero-title mt-5 font-heading text-[2.7rem] leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
              A clearer future, drawn from how a student actually thinks.
            </h1>
            <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              NovoEduversity pairs neuroscience-based counselling with practical admissions work
              across 41+ countries, Indian campuses, and medical pathways abroad.
            </p>
            <div className="hero-actions mt-7 flex flex-wrap gap-3">
              <LinkButton href="/contact" className="h-12 rounded-full px-5 text-base">
                Book a counselling session
              </LinkButton>
              <LinkButton
                href="#path"
                variant="outline"
                className="h-12 rounded-full px-5 text-base"
              >
                Find the right starting point
              </LinkButton>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((item, index) => (
                <div key={item.label} className="hero-stat rounded-2xl border border-border bg-card/80 px-3 py-3">
                  <dt className="text-xs text-muted-foreground">{item.label}</dt>
                  <dd
                    className="font-heading text-2xl text-primary"
                    data-count={statMeta[index].count}
                    data-suffix={statMeta[index].suffix}
                    data-final={statMeta[index].final}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -left-4 top-8 hidden h-28 w-28 rounded-full border border-gold/40 lg:block" />
            <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(11,51,48,0.7)]">
              <Image
                src="/images/presence.jpg"
                alt="Students and families connected with NovoEduversity guidance"
                fill
                priority
                className="hero-photo-img object-cover will-change-transform"
                sizes="(min-width: 1024px) 42vw, 90vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b3330]/90 to-transparent p-5 text-[#f6f3ec]">
                <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">NeuroGlyph-MBA</p>
                <p className="mt-1 font-heading text-2xl">Decode the blueprint, then choose the campus.</p>
              </div>
            </div>
            <div className="hero-float absolute -bottom-5 -left-2 hidden w-48 overflow-hidden rounded-2xl border-4 border-[#f6f3ec] shadow-lg sm:block">
              <Image
                src="/images/blueprint.jpg"
                alt=""
                width={240}
                height={160}
                className="h-28 w-full object-cover"
              />
            </div>
            <div className="hero-float absolute -right-2 top-6 rounded-2xl border border-border bg-card px-4 py-3 shadow-md">
              <p className="text-xs text-muted-foreground">Admissions desk</p>
              <a href={site.phoneHref} className="font-medium text-primary">
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CountryMarquee />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rise flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">What we guide</p>
            <h2 className="mt-2 max-w-xl font-heading text-4xl tracking-tight">
              Four routes, one counselling standard.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Each path has its own page, and every route begins with the same careful first conversation.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Link
                key={service.href}
                href={service.href}
                className="rise group grid overflow-hidden rounded-[1.5rem] border border-border bg-card transition-transform duration-200 hover:-translate-y-0.5 sm:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative min-h-48">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 768px) 25vw, 100vw"
                  />
                </div>
                <div className="flex flex-col p-5">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gold">
                    <Icon className="size-4" aria-hidden />
                    {service.kicker}
                  </p>
                  <h3 className="mt-2 font-heading text-3xl">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{service.copy}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Explore
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Who the desk is for</p>
          <h2 className="mt-2 max-w-2xl font-heading text-4xl tracking-tight">
            Guidance that starts from the decision already in front of the family.
          </h2>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item) => (
            <article key={item.title} className="rise rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="path" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <PathFinder />
        </div>
      </section>

      <section className="bg-teal-deep py-16 text-[#f6f3ec]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rise">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">Career architect</p>
            <h2 className="mt-2 font-heading text-4xl tracking-tight sm:text-5xl">
              NeuroGlyph-MBA reads the blueprint before the brochure.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#f6f3ec]/80">
              Dermatoglyphics and psychometric tools are used to describe strengths, learning style,
              and direction. A counsellor then turns that reading into a plan for study, exams, and
              the next decision.
            </p>
            <LinkButton
              href="/career-counselling"
              className="mt-6 h-12 rounded-full bg-gold px-5 text-[#1a1408] hover:bg-gold/90"
            >
              See how a session works
            </LinkButton>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              ["Brain mapping", "Cognitive profile across attention, language, and practical reasoning."],
              ["Fingerprint science", "Dermatoglyphics linked to learning preferences and multiple intelligences."],
              ["Psychometrics", "Aptitude and interest measures that sit beside the fingerprint reading."],
              ["Written roadmap", "Courses, exams, and milestones a family can actually follow."],
            ].map(([title, copy]) => (
              <li key={title} className="rise rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-heading text-2xl">{title}</p>
                <p className="mt-2 text-sm leading-6 text-[#f6f3ec]/75">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">The first conversation</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">What happens before any application.</h2>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {firstVisit.map((item, index) => (
            <article key={item.title} className="rise rounded-[1.4rem] border border-border bg-card p-5">
              <p className="font-heading text-3xl text-gold">0{index + 1}</p>
              <h3 className="mt-2 font-heading text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dest-pin overflow-hidden py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:max-w-none lg:px-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">A wider map</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">Places families compare first.</h2>
        </div>
        <div className="dest-track mt-6 flex w-max gap-4 px-4 will-change-transform sm:px-6">
          {destinations.map((item) => (
            <article
              key={item.name}
              className="w-[16.5rem] shrink-0 overflow-hidden rounded-[1.4rem] border border-border bg-card sm:w-[19rem]"
            >
              <div className="relative h-36">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="304px"
                  loading="eager"
                />
                <Image
                  src={item.flag}
                  alt={`${item.name} flag`}
                  width={42}
                  height={28}
                  loading="eager"
                  className="absolute bottom-2 left-2 h-6 w-9 rounded-sm object-cover ring-1 ring-white/80"
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">Destination</p>
                <h3 className="mt-2 font-heading text-3xl">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.note}</p>
                <p className="mt-3 text-sm leading-6 text-ink/80">{item.courses}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="rise text-xs uppercase tracking-[0.18em] text-gold">Study destinations</p>
        <h2 className="rise mt-2 font-heading text-4xl tracking-tight">Countries students ask about most.</h2>
        <p className="rise mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          NovoEduversity supports study across 41+ countries and 1,000+ universities. These eight are
          common starting points; the shortlist is always personal.
        </p>
        <div className="rise mt-6">
          <DestinationRail />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <p className="rise text-xs uppercase tracking-[0.18em] text-gold">How guidance unfolds</p>
        <h2 className="rise mt-2 font-heading text-4xl tracking-tight">From the first question to departure.</h2>
        <div className="journey-track relative mt-8">
          <div className="mb-4 hidden h-1 overflow-hidden rounded-full bg-secondary md:block" aria-hidden>
            <div className="journey-progress h-full origin-left scale-x-0 rounded-full bg-gold" />
          </div>
          <ol className="grid gap-3 md:grid-cols-5">
            {journey.map((item) => (
              <li key={item.step} className="rise journey-step rounded-2xl border border-border bg-card p-4">
                <p className="font-heading text-3xl text-gold">{item.step}</p>
                <h3 className="mt-2 font-heading text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Papers to gather</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">A working file, built with the student.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Exact lists change by country and university. These are the papers families are usually
            asked to start collecting while the shortlist is still being shaped.
          </p>
        </div>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {documents.map((item) => (
            <li key={item} className="rise rounded-xl border border-border bg-card px-4 py-3 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Exams and scores</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">Preparation that serves the plan.</h2>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {examSupport.map((item) => (
            <article key={item.title} className="rise rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </article>
          ))}
        </div>
        <div className="rise mt-5">
          <LinkButton href="/test-series" variant="outline" className="h-11 rounded-full px-4">
            See the test series
          </LinkButton>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid items-center gap-8 overflow-hidden rounded-[1.8rem] border border-border bg-card lg:grid-cols-2">
          <div className="relative min-h-72">
            <Image
              src="/images/global-learning.png"
              alt="Global learning pathways supported by NovoEduversity"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="rise p-6 sm:p-10">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Academic advisory</p>
            <h2 className="mt-2 font-heading text-4xl">Guidance led by long practice, not a script.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              The admissions practice associated with this desk is led by Dr. Anil Chaudhary, an
              academician with postgraduate study in pharmacology and further training in psychology.
              Families are guided with academic insight and a human reading of the student in front of them.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Published figures from that practice describe more than 25 years in education, with
              counselling experience across thousands of students.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">After an offer</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">Support continues past the admission letter.</h2>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {afterOffer.map((item) => (
            <li key={item.title} className="rise rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise">
          <TestimonialSlider />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rise rounded-[1.6rem] border border-border bg-card p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Digital skills</p>
          <h2 className="mt-2 font-heading text-3xl">Practical skills beside academic planning.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            NovoEduversity also introduces contemporary tools that help students present their work
            and understand how modern teams communicate.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="rounded-full border border-border bg-secondary px-4 py-2 text-sm">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-6xl px-4 sm:px-6">
        <div className="rise grid gap-6 rounded-[1.6rem] bg-teal-deep p-6 text-[#f6f3ec] sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">Visit Panipat</p>
            <h2 className="mt-2 font-heading text-4xl">The conversation can happen in person.</h2>
            <p className="mt-3 text-sm leading-7 text-[#f6f3ec]/80">{site.address}</p>
            <p className="mt-2 text-sm leading-7 text-[#f6f3ec]/80">{site.hours}</p>
          </div>
          <div className="flex flex-col justify-center gap-3">
            <a href={site.phoneHref} className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-5 text-sm font-medium text-[#1a1408]">
              Call {site.phone}
            </a>
            <a href={site.whatsapp} className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-5 text-sm">
              WhatsApp the admissions desk
            </a>
            <p className="text-sm text-[#f6f3ec]/75">
              Career sessions can also be arranged through the NeuroGlyph desk on {site.neuroPhone}.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Questions</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight">Before you call.</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            If the answer is not here, the desk is on {site.phone}.
          </p>
        </div>
        <FaqList />
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Start here</p>
          <h2 className="mt-2 font-heading text-4xl tracking-tight sm:text-5xl">
            Tell us the decision in front of you.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Share a name, a phone number, and the path you are weighing. A counsellor from the
            Panipat office will call back. You can also visit {site.address}.
          </p>
        </div>
        <EnquiryForm />
      </section>
    </HomeMotion>
  );
}
