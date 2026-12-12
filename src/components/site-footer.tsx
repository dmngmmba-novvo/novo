import Image from "next/image";
import Link from "next/link";
import { nav, photoCredits, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#1c4541] bg-teal-deep text-[#f6f3ec]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt=""
              width={48}
              height={48}
              className="size-11 rounded-full object-cover"
            />
            <p className="font-heading text-2xl">NovoEduversity</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#f6f3ec]/80">
            Neuroscience-based career counselling and international education guidance from
            Panipat, for students and families planning the next serious step.
          </p>
          <p className="mt-4 text-sm leading-6 text-[#f6f3ec]/80">{site.address}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gold-soft">Talk to us</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={site.phoneHref} className="hover:underline">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} className="hover:underline">
                WhatsApp the admissions desk
              </a>
            </li>
            <li>
              <a href={`mailto:${site.admissionsEmail}`} className="hover:underline">
                {site.admissionsEmail}
              </a>
            </li>
            <li className="text-[#f6f3ec]/75">{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[#f6f3ec]/65 sm:px-6">
          © 2026 NovoEduversity. Career counselling, study abroad, and
          admissions guidance.
        </p>
        <p className="mx-auto max-w-6xl px-4 pb-4 text-xs leading-5 text-[#f6f3ec]/55 sm:px-6">
          Destination photographs: {photoCredits.join("; ")}.
        </p>
      </div>
    </footer>
  );
}
