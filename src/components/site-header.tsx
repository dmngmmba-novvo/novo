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
import { menuCountries } from "@/lib/countries";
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
              {item.href === "/countries" ? (
                <div className="invisible absolute left-0 top-full z-50 w-56 rounded-xl border border-border bg-white p-2 opacity-0 shadow-lg group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {menuCountries.map((country) => (
                    <Link
                      key={country.slug}
                      href={`/countries/${country.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                    >
                      {country.name}
                    </Link>
                  ))}
                  <Link href="/countries" className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary">
                    All countries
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
                {menuCountries.map((country) => (
                  <SheetClose
                    key={country.slug}
                    nativeButton={false}
                    render={
                      <Link href={`/countries/${country.slug}`} className="rounded-lg px-3 py-2 text-sm text-muted-foreground" />
                    }
                  >
                    Study in {country.name}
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
