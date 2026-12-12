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
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-[#f6f3ec]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 rounded-md">
          <Image
            src="/images/logo.png"
            alt="NovoEduversity logo"
            width={48}
            height={48}
            className="size-11 rounded-full object-cover"
            priority
          />
          <span className="leading-tight">
            <span className="block font-heading text-lg tracking-tight text-ink">
              NovoEduversity
            </span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Panipat · Global education
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm text-ink/80 transition-colors hover:bg-secondary hover:text-ink",
                pathname === item.href && "bg-secondary text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-ink md:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phone}
          </a>
          <LinkButton href="/contact" className="hidden h-11 rounded-full px-4 sm:inline-flex">
            Book a session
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
            <SheetContent side="right" className="bg-[#f6f3ec]">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/" className="rounded-lg px-3 py-3 text-base" />}
                >
                  Home
                </SheetClose>
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={
                      <Link href={item.href} className="rounded-lg px-3 py-3 text-base" />
                    }
                  >
                    {item.label}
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
                  Book a session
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
