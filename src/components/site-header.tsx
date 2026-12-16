"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { countries } from "@/lib/countries";
import { addOnServices, nav, servicesOffered, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function openEnquiry() {
    setMenuOpen(false);
    setEnquiryOpen(true);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="bg-[#0c3c3c] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-xs sm:px-6">
          <p className="text-white/80">Study abroad consultants · Panipat</p>
          <div className="flex items-center gap-4">
            <a href={site.phoneHref} className="font-semibold">
              {site.phone}
            </a>
            <a href={`mailto:${site.workEmail}`} className="hidden sm:inline">
              {site.workEmail}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 rounded-md">
          <Image
            src="/images/logo.png"
            alt="NovvoEduversity logo"
            width={48}
            height={48}
            className="size-11 shrink-0 rounded-full object-cover"
            priority
          />
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-lg font-bold tracking-tight text-ink">
              NovvoEduversity
            </span>
            <span className="block whitespace-nowrap text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Global Career Architect
            </span>
          </span>
        </Link>

        <nav className="hidden min-w-0 items-center gap-0.5 xl:flex" aria-label="Primary">
          {nav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                prefetch
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm text-ink/80 transition-colors hover:bg-secondary hover:text-ink",
                  pathname === item.href && "bg-secondary text-ink",
                )}
                aria-haspopup={item.href === "/study-abroad" || item.href === "/services" ? "true" : undefined}
              >
                {item.label}
                {item.href === "/study-abroad" || item.href === "/services" ? (
                  <ChevronDown className="size-3.5 opacity-70" aria-hidden />
                ) : null}
              </Link>
              {item.href === "/study-abroad" ? (
                <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-[min(44rem,calc(100vw-2rem))] pt-2 opacity-0 shadow-none transition-opacity duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-border bg-white p-3 shadow-xl">
                    <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">All countries</p>
                    <div className="grid max-h-[70vh] grid-cols-2 gap-1 overflow-y-auto sm:grid-cols-3">
                      {countries.map((country) => (
                        <Link
                          key={country.slug}
                          href={`/study-abroad/${country.slug}`}
                          prefetch={false}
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
                </div>
              ) : null}
              {item.href === "/services" ? (
                <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 pt-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-border bg-white p-3 shadow-xl">
                    <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Our services</p>
                    <div className="grid max-h-[70vh] grid-cols-2 gap-2 overflow-y-auto lg:grid-cols-3">
                      {servicesOffered.map((service) => (
                        <Link
                          key={service.title}
                          href={service.href}
                          className="overflow-hidden rounded-xl border border-border bg-[#f7f4ee] transition-colors hover:border-primary/40 hover:bg-white"
                        >
                          <span className="relative block h-20">
                            <Image
                              src={service.image}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="180px"
                            />
                          </span>
                          <span className="block px-2 py-2 text-sm font-semibold leading-5 text-ink">{service.title}</span>
                        </Link>
                      ))}
                    </div>
                    <p className="px-2 pb-2 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Add-on services</p>
                    <div className="grid grid-cols-3 gap-2">
                      {addOnServices.map((service) => (
                        <Link
                          key={service.title}
                          href={service.href}
                          className="overflow-hidden rounded-xl border border-border bg-[#f4ead4] transition-colors hover:border-primary/40 hover:bg-white"
                        >
                          <span className="relative block h-16">
                            <Image src={service.image} alt="" fill className="object-cover" sizes="140px" />
                          </span>
                          <span className="block px-2 py-2 text-sm font-semibold leading-5 text-ink">{service.title}</span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/services#add-on-services" className="mt-2 block rounded-lg px-2 py-2 text-sm font-semibold text-primary">
                      Open the services page
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full px-2 py-2 text-sm text-ink 2xl:inline-flex"
          >
            <Phone className="size-4 shrink-0" aria-hidden />
            {site.phone}
          </a>
          <Button
            type="button"
            className="hidden h-11 whitespace-nowrap rounded-full bg-[#1f6b5c] px-4 text-white hover:bg-[#1f6b5c]/90 sm:inline-flex"
            onClick={openEnquiry}
          >
            Enquire now
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="size-11 xl:hidden"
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
                <Link href="/" prefetch className="rounded-lg px-3 py-3 text-base" onClick={closeMenu}>
                  Home
                </Link>
                <Link href="/study-abroad" prefetch className="rounded-lg px-3 py-3 text-base" onClick={closeMenu}>
                  Study abroad
                </Link>
                {countries.map((country) => (
                  <Link
                    key={country.slug}
                    href={`/study-abroad/${country.slug}`}
                    prefetch={false}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground"
                    onClick={closeMenu}
                  >
                    <Image src={country.flag} alt="" width={28} height={18} className="h-4 w-7 rounded-[2px] object-cover" />
                    {country.name}
                  </Link>
                ))}
                <Link href="/services" prefetch className="rounded-lg px-3 py-3 text-base" onClick={closeMenu}>
                  Services
                </Link>
                {servicesOffered.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground"
                    onClick={closeMenu}
                  >
                    <Image
                      src={service.image}
                      alt=""
                      width={48}
                      height={36}
                      className="h-9 w-12 shrink-0 rounded-md object-cover"
                    />
                    {service.title}
                  </Link>
                ))}
                <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Add-on services</p>
                {addOnServices.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground"
                    onClick={closeMenu}
                  >
                    <Image
                      src={service.image}
                      alt=""
                      width={48}
                      height={36}
                      className="h-9 w-12 shrink-0 rounded-md object-cover"
                    />
                    {service.title}
                  </Link>
                ))}
                {nav
                  .filter((item) => item.href !== "/study-abroad" && item.href !== "/services")
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch
                      className="rounded-lg px-3 py-3 text-base"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                <button
                  type="button"
                  className="mt-2 rounded-full bg-primary px-4 py-3 text-center text-primary-foreground"
                  onClick={openEnquiry}
                >
                  Enquire now
                </button>
                <a href={site.phoneHref} className="px-3 py-3 text-sm">
                  Call {site.phone}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <EnquiryDialog open={enquiryOpen} onOpenChange={setEnquiryOpen} />
    </header>
  );
}
