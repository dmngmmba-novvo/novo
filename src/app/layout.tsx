import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Chatbot } from "@/components/chatbot";
import { WhatsAppIcon } from "@/components/contact-icons";
import { ChromeMotion } from "@/components/motion/chrome-motion";
import { PageMotion } from "@/components/motion/page-motion";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jakartaHeading = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NovvoEduversity | Career architecture and study abroad from Panipat",
    template: "%s | NovvoEduversity",
  },
  description:
    "NovvoEduversity guides students through neuroscience-based career counselling, study abroad, MBBS abroad, Indian campus admissions, and test preparation.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jakartaHeading.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>
            {`.hero-kicker,.hero-title,.hero-copy,.hero-actions,.hero-photo,.hero-float,.page-enter,.draw-rule{opacity:1!important;transform:none!important}`}
          </style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <ChromeMotion />
        <ScrollProgress />
        <SiteHeader />
        <main id="main" className="flex-1">
          <PageMotion>{children}</PageMotion>
        </main>
        <SiteFooter />
        <Chatbot />
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/95 p-2 backdrop-blur md:hidden">
          <div className="flex gap-2">
            <a
              href={site.whatsapp}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1fad5a] text-sm font-medium text-white"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
            <a
              href="/contact"
              className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
            >
              Enquire
            </a>
          </div>
        </div>
        <div className="h-16 md:hidden" aria-hidden />
      </body>
    </html>
  );
}
