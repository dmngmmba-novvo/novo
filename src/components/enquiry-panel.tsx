import Image from "next/image";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/enquiry-form";

export function EnquiryPanel({
  image,
  alt,
  eyebrow = "Enquiry",
  title,
  copy,
  defaultInterest,
  children,
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  copy: string;
  defaultInterest?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="rise grid overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-[0_24px_60px_-36px_rgba(12,60,60,0.45)] lg:grid-cols-2">
        <div className="relative min-h-[17rem] lg:min-h-full">
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c3c3c] via-[#0c3c3c]/55 to-[#0c3c3c]/15" />
          <div className="relative z-10 flex h-full min-h-[17rem] flex-col justify-end p-6 text-white sm:p-8 lg:min-h-[34rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">{eyebrow}</p>
            <h2 className="mt-2 max-w-md text-3xl tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/85">{copy}</p>
            {children ? <div className="mt-5">{children}</div> : null}
          </div>
        </div>
        <div className="flex items-center bg-[#f7f4ee] p-4 sm:p-6 lg:p-8">
          <div className="w-full">
            <EnquiryForm defaultInterest={defaultInterest} />
          </div>
        </div>
      </div>
    </section>
  );
}
