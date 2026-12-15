import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryPanel } from "@/components/enquiry-panel";
import { LinkButton } from "@/components/link-button";
import {
  aboutAnchors,
  aboutMission,
  aboutStory,
  aboutTeam,
  aboutValues,
  whyNovvo,
} from "@/lib/about";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Our story, mission, counselling team, and the reasons families start with NovvoEduversity in Panipat.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0c3c3c] text-white">
        <div className="pointer-events-none absolute -left-16 top-10 size-72 rounded-full bg-[#d4b06a]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 size-80 rounded-full bg-[#1f6b5c]/45 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle_at_bottom,rgba(212,176,106,0.18),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="page-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">
              About NovvoEduversity
            </p>
            <h1 className="page-enter mt-3 max-w-xl text-4xl tracking-tight sm:text-5xl lg:text-6xl">
              Discover yourself.
              <span className="block text-[#f0d7a4]">Design your future.</span>
              <span className="block">Go beyond boundaries.</span>
            </h1>
            <p className="page-enter mt-5 max-w-xl text-sm leading-7 text-white/80">
              A career architecture and study abroad practice in Panipat. The story, the method, the counselling desks, and the reasons families begin here before a course or country is chosen.
            </p>
            <div className="page-enter mt-7 flex flex-wrap gap-3">
              <LinkButton href="/contact" className="h-12 rounded-full bg-[#d4b06a] px-5 text-[#0c3c3c] hover:bg-[#d4b06a]/90">
                Book a conversation
              </LinkButton>
              <LinkButton
                href="#story"
                variant="outline"
                className="h-12 rounded-full border-white/25 bg-white/5 px-5 text-white hover:bg-white/10"
              >
                Read our story
              </LinkButton>
            </div>
          </div>
          <div className="page-enter relative min-h-72 overflow-hidden rounded-[1.8rem] border border-white/10 lg:min-h-[26rem]">
            <Image
              src="/images/scenes/counselling.jpg"
              alt="A NovvoEduversity counsellor speaking with a student"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 42vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c3c3c] via-[#0c3c3c]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4b06a]">Established</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{aboutStory.founded}</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">Head office on Gohana Road, Panipat.</p>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="About sections" className="border-b border-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {aboutAnchors.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-border bg-[#f7f4ee] px-3.5 py-2 text-sm text-[#0c3c3c] hover:border-[#1f6b5c]/35 hover:bg-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="story" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our story</p>
            <h2 className="mt-2 text-3xl tracking-tight text-[#0c3c3c] sm:text-4xl">
              Built around the student, then the destination.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{aboutStory.summary}</p>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-border bg-[#f7f4ee] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f6b5c]">Head office</p>
              <p className="mt-2 text-sm leading-6 text-[#0c3c3c]">{aboutStory.office}</p>
              <p className="mt-3 text-sm text-muted-foreground">{site.hours}</p>
            </div>
          </div>
          <ol className="space-y-4">
            {aboutStory.chapters.map((chapter, index) => (
              <li
                key={chapter.title}
                className="rise relative rounded-[1.4rem] border border-border bg-white p-5 pl-6 shadow-[0_18px_40px_-34px_rgba(12,60,60,0.45)]"
              >
                <span className="absolute left-0 top-5 h-10 w-1 rounded-r-full bg-[#d4b06a]" />
                <p className="text-sm font-bold text-[#c6a15a]">0{index + 1}</p>
                <h3 className="mt-1 text-xl font-bold text-[#0c3c3c]">{chapter.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{chapter.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="mission" className="scroll-mt-28 bg-[#f7f4ee] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
            <article className="rounded-[1.8rem] bg-[#0c3c3c] p-7 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Mission</p>
              <h2 className="mt-3 text-3xl tracking-tight sm:text-4xl">A direction the family can stand behind.</h2>
              <p className="mt-4 text-sm leading-7 text-white/80">{aboutMission.mission}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["41+", "Destinations"],
                  ["1,000+", "Universities listed"],
                  ["25+", "Years of guidance"],
                  ["5k+", "Students guided"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                    <p className="text-2xl font-semibold text-[#f0d7a4]">{value}</p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/65">{label}</p>
                  </div>
                ))}
              </div>
            </article>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Approach</p>
              <h2 className="mt-2 text-3xl tracking-tight text-[#0c3c3c] sm:text-4xl">How the desk works.</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {aboutMission.approach.map((item) => (
                  <article key={item.title} className="rise rounded-[1.35rem] border border-border bg-white p-5">
                    <h3 className="text-lg font-bold text-[#0c3c3c]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Values</p>
            <h2 className="mt-2 text-3xl tracking-tight text-[#0c3c3c]">What stays constant in every conversation.</h2>
            <dl className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {aboutValues.map(([title, copy]) => (
                <div key={title} className="rise rounded-[1.3rem] border border-border bg-white px-5 py-4">
                  <dt className="font-bold text-[#0c3c3c]">{title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="team" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Team / Counsellors</p>
          <h2 className="mt-2 text-3xl tracking-tight text-[#0c3c3c] sm:text-4xl">
            Four desks. One student plan.
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Families meet the desk that matches the question of the day. The notes stay connected, so career counselling, country shortlists, medical routes, and departure support do not drift apart.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {aboutTeam.map((member, index) => (
            <article
              key={member.title}
              className="rise group overflow-hidden rounded-[1.6rem] border border-border bg-white shadow-[0_22px_50px_-40px_rgba(12,60,60,0.5)]"
            >
              <div className="relative min-h-52 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c3c3c]/85 via-[#0c3c3c]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4b06a]">0{index + 1}</p>
                  <h3 className="mt-1 text-2xl font-bold text-white">{member.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{member.focus}</p>
                </div>
              </div>
              <p className="p-5 text-sm leading-6 text-muted-foreground">{member.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 overflow-hidden rounded-[1.6rem] border border-border bg-[#0c3c3c] text-white lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Meet the desk</p>
            <h3 className="mt-2 text-3xl tracking-tight">Parents are welcome on the first call.</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Sessions for career counselling are offered offline and in person from Panipat. Study abroad and admissions conversations can continue by phone, WhatsApp, or a booked visit.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center rounded-full bg-[#d4b06a] px-4 text-sm font-medium text-[#0c3c3c]"
              >
                Call {site.phone}
              </a>
              <a
                href={site.whatsapp}
                className="inline-flex h-11 items-center rounded-full border border-white/20 px-4 text-sm font-medium text-white hover:bg-white/10"
              >
                WhatsApp the desk
              </a>
            </div>
          </div>
          <div className="relative min-h-56">
            <Image
              src="/images/partners/partner-counselling.jpg"
              alt="A counselling conversation with a student and parent"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="why" className="scroll-mt-28 relative overflow-hidden bg-[#0c3c3c] py-16 text-white">
        <div className="pointer-events-none absolute -left-10 top-20 size-64 rounded-full bg-[#1f6b5c]/35 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 size-72 rounded-full bg-[#d4b06a]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">Why NovvoEduversity</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">
              Your study abroad journey begins with a clear plan.
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/75">
              These are the details families ask for when they want more than a slogan: how counselling starts, how destinations are compared, and what support continues after an offer arrives.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {whyNovvo.map((item, index) => (
              <li
                key={item.title}
                className="rise rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
              >
                <p className="text-sm font-bold text-[#d4b06a]">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{item.copy}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="/career-counselling" className="h-11 rounded-full bg-[#d4b06a] px-5 text-[#0c3c3c] hover:bg-[#d4b06a]/90">
              Explore career architect
            </LinkButton>
            <Link href="/study-abroad" className="text-sm font-semibold text-[#f0d7a4] hover:underline">
              Open study abroad destinations
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-16">
        <EnquiryPanel
          image="/images/services/career-architect.jpg"
          alt="A counsellor reviewing study options with a student and parent"
          eyebrow="About NovvoEduversity"
          title="Talk with the counselling desk"
          copy="Share the student’s class or current role, the city you are writing from, and whether you want career counselling, study abroad, or both."
          defaultInterest="Career Architect"
        />
      </div>
    </>
  );
}
