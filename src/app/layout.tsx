import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { PageMotion } from "@/components/motion/page-motion";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NovoEduversity | Career architecture and study abroad from Panipat",
    template: "%s | NovoEduversity",
  },
  description:
    "NovoEduversity guides students through neuroscience-based career counselling, study abroad, MBBS abroad, Indian campus admissions, and test preparation.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main" className="flex-1">
          <PageMotion>{children}</PageMotion>
        </main>
        <SiteFooter />
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-[#f6f3ec]/95 p-2 backdrop-blur md:hidden">
          <div className="flex gap-2">
            <a
              href={site.phoneHref}
              className="flex h-11 flex-1 items-center justify-center rounded-full border border-border bg-card text-sm font-medium"
            >
              Call
            </a>
            <a
              href="/contact"
              className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
            >
              Book a session
            </a>
          </div>
        </div>
        <div className="h-16 md:hidden" aria-hidden />
      </body>
    </html>
  );
}
