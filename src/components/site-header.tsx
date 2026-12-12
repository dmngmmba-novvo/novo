"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { countries } from "@/lib/countries";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="hidden bg-[#163a8a] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <p>Study abroad, career guidance, and admissions support</p>
          <div className="flex items-center gap-4">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.workEmail}`}>{site.workEmail}</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 rounded-md">
          <Image
            src="/images/logo.png"
            alt="NovoEduversity logo"
            width={48}
            height={48}
            className="size-11 shrink-0 rounded-full object-cover"
            priority
          />
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-lg font-bold tracking-tight text-ink">
              NovoEduversity
            </span>
            <span className="block whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Global education
            </span>
          </span>
        </Link>

        <nav className="hidden min-w-0 items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm text-ink/80 transition-colors hover:bg-secondary hover:text-ink",
                  pathname === item.href && "bg-secondary text-ink",
                )}
              >
                {item.label}
              </Link>
              {item.href === "/study-abroad" ? (
                <div className="invisible absolute left-0 top-full z-50 w-[min(44rem,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-3 opacity-0 shadow-xl group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">All countries</p>
                  <div className="grid max-h-[70vh] grid-cols-2 gap-1 overflow-y-auto sm:grid-cols-3">
                    {countries.map((country) => (
                      <Link
                        key={country.slug}
                        href={`/study-abroad/${country.slug}`}
                        className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-secondary"
                      >
                        <Image
                          src={country.flag}
                          alt=""
                          width={28}
                          height={18}
                          className="h-4 w-7 shrink-0 rounded-[2px] object-cover"
                        />
                        <span className="truncate">{country.name}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/study-abroad" className="mt-2 block rounded-lg px-2 py-2 text-sm font-semibold text-primary">
                    Open the study abroad page
                  </Link>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full px-2 py-2 text-sm text-ink xl:inline-flex"
          >
            <Phone className="size-4 shrink-0" aria-hidden />
            {site.phone}
          </a>
          <LinkButton href="/contact" className="hidden h-11 whitespace-nowrap rounded-full bg-[#ff6a56] px-4 text-white hover:bg-[#ff6a56]/90 sm:inline-flex">
            Enquire now
          </LinkButton>
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="size-11 lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-white">
              <SheetHeader>
                <SheetTitle className="text-xl">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 overflow-y-auto px-4 pb-6" aria-label="Mobile">
                <SheetClose nativeButton={false} render={<Link href="/" className="rounded-lg px-3 py-3 text-base" />}>
                  Home
                </SheetClose>
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={<Link href={item.href} className="rounded-lg px-3 py-3 text-base" />}
                  >
                    {item.label}
                  </SheetClose>
                ))}
                {countries.map((country) => (
                  <SheetClose
                    key={country.slug}
                    nativeButton={false}
                    render={
                      <Link href={`/study-abroad/${country.slug}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground" />
                    }
                  >
                    <Image src={country.flag} alt="" width={28} height={18} className="h-4 w-7 rounded-[2px] object-cover" />
                    {country.name}
                  </SheetClose>
                ))}
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/contact"
                      className="mt-2 rounded-full bg-primary px-4 py-3 text-center text-primary-foreground"
                    />
                  }
                >
                  Enquire now
                </SheetClose>
                <a href={site.phoneHref} className="px-3 py-3 text-sm">
                  Call {site.phone}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
