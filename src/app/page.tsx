import Image from "next/image";
import Link from "next/link";
import { CountryBanner } from "@/components/country-banner";
import { CountryRibbon } from "@/components/country-ribbon";
import { EnquiryForm } from "@/components/enquiry-form";
import { HomeMotion } from "@/components/motion/home-motion";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { LinkButton } from "@/components/link-button";
import { briefCountries, tabCountries } from "@/lib/countries";
import { addOnServices, servicesOffered, site, usps, workflow } from "@/lib/content";

export default function HomePage() {
  return (
    <HomeMotion>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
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
              <LinkButton href="/countries" variant="outline" className="h-12 rounded-full px-5 text-base">
                Browse countries
              </LinkButton>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["52", "Destinations"],
                ["1,000+", "Universities listed"],
                ["25+", "Years of guidance"],
                ["Online", "IELTS preparation"],
              ].map(([value, label]) => (
                <div key={label} className="hero-stat rounded-2xl border border-border bg-white px-3 py-3 shadow-sm">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-2xl font-bold text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(22,58,138,0.7)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/students.jpg"
              alt="Students preparing for international study"
              fill
              priority
              className="hero-photo-img object-cover"
              sizes="(min-width: 1024px) 42vw, 90vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#163a8a]/90 to-transparent p-5 text-white">
              <p className="text-xs uppercase tracking-[0.16em] text-[#fdaf4d]">Countries</p>
              <p className="mt-1 text-2xl font-bold">Banners with the destination name.</p>
            </div>
          </div>
        </div>
      </section>

      <CountryRibbon />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rise flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Study destinations</p>
            <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Country banners</h2>
          </div>
          <Link href="/countries" className="text-sm font-semibold text-primary">
            See every country
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {briefCountries.map((country) => (
            <div key={country.slug} className="rise">
              <CountryBanner country={country} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f4f7ff] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
          <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">Guidance for the decision in front of you.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service) => (
              <Link key={service.title} href={service.href} className="rise rounded-2xl border border-border bg-white p-5 shadow-sm">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.copy}</p>
              </Link>
            ))}
          </div>
          <h3 className="rise mt-10 text-2xl font-bold">Add-on services</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {addOnServices.map((service) => (
              <article key={service.title} className="rise rounded-2xl bg-[#ffe7c9] p-5">
                <h4 className="text-lg font-bold">{service.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[#6a4310]">{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our workflow</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">From the first enquiry to arrival.</h2>
        <ol className="mt-6 grid gap-3 md:grid-cols-3">
          {workflow.map((item) => (
            <li key={item.step} className="rise rounded-2xl border border-border bg-white p-5">
              <p className="text-sm font-bold text-[#ff6a56]">{item.step}</p>
              <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#163a8a] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdaf4d]">Our USPs</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Why families start here.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {usps.map((item) => (
              <article key={item.title} className="rise rounded-2xl bg-white/10 p-5">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="rise text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why this country</p>
        <h2 className="rise mt-2 text-3xl tracking-tight sm:text-4xl">A short brief for the main destinations.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {briefCountries.map((country) => (
            <article key={country.slug} className="rise rounded-2xl border border-border bg-white p-5">
              <div className="flex items-center gap-3">
                <Image src={country.flag} alt="" width={36} height={24} className="h-6 w-9 rounded-sm object-cover" />
                <h3 className="text-xl font-bold">{country.name}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{country.why}</p>
              <p className="mt-2 text-sm leading-6">{country.industry}</p>
              <Link href={`/countries/${country.slug}`} className="mt-3 inline-block text-sm font-semibold text-primary">
                View {country.name}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise rounded-[1.6rem] bg-[#dbe8ff] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">IELTS preparation online</p>
          <h2 className="mt-2 text-3xl tracking-tight">Prepare for the score your universities ask for.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Online IELTS preparation sits beside the country shortlist, so practice follows the destination rather than a generic target.
          </p>
          <LinkButton href="/ielts" className="mt-5 h-11 rounded-full px-4">
            See IELTS preparation
          </LinkButton>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise">
          <TestimonialSlider />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="rise rounded-[1.6rem] border border-border bg-white p-6 sm:p-8">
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
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-2">
        <div className="rise">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Enquiry form</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">Tell us what you want to study, and where.</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Call {site.phone}, WhatsApp the same number, or email {site.workEmail}. {tabCountries.length} destinations
            appear in the countries list.
          </p>
        </div>
        <EnquiryForm />
      </section>
    </HomeMotion>
  );
}
