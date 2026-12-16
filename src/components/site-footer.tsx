import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { menuCountries } from "@/lib/countries";
import { nav, photoCredits, site } from "@/lib/content";
import { destinationCredits } from "@/lib/destination-credits";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#0c3c3c] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="" width={48} height={48} className="size-11 rounded-full object-cover" />
            <p className="text-2xl font-bold">NovvoEduversity</p>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/80">
            Study abroad consulting from Panipat: courses, universities, IELTS, visa papers, and departure support for students and families.
          </p>
          <p className="mt-4 text-sm leading-6 text-white/80">{site.address}</p>
          <a
            href="/NovvoEduversity-website-content.docx"
            download="NovvoEduversity-website-content.docx"
            className="mt-4 inline-flex text-sm font-semibold text-[#d4b06a] hover:underline"
          >
            Download website content
          </a>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#d4b06a]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[{ href: "/programs", label: "Study directions" }, ...nav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#d4b06a]">Study abroad</p>
          <ul className="mt-3 space-y-2 text-sm">
            {menuCountries.map((country) => (
              <li key={country.slug}>
                <Link href={`/study-abroad/${country.slug}`} className="hover:underline">
                  {country.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#d4b06a]">Talk to us</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={site.phoneHref} className="hover:underline">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} className="hover:underline">
                WhatsApp the desk
              </a>
            </li>
            <li>
              <a href={`mailto:${site.workEmail}`} className="hover:underline">
                {site.workEmail}
              </a>
            </li>
            <li className="text-white/75">{site.hours}</li>
            <li className="pt-2">
              <SocialLinks tone="dark" />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-white/70 sm:px-6">
          © 2026 NovvoEduversity. Career counselling, study abroad, and admissions guidance.
        </p>
        <p className="mx-auto max-w-7xl px-4 pb-4 text-xs leading-5 text-white/55 sm:px-6">
          Destination photographs: {photoCredits.join("; ")}. Additional destination photographs from Wikimedia Commons: {destinationCredits.join("; ")}. Student scenes are illustrative photographs made for this site.
        </p>
      </div>
    </footer>
  );
}
