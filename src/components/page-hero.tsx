import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PageHero({
  kicker,
  title,
  copy,
  image,
  alt,
  interest,
}: {
  kicker: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  interest?: string;
}) {
  const href = interest ? `/contact?interest=${encodeURIComponent(interest)}` : "/contact";
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-gold">{kicker}</p>
        <h1 className="mt-3 font-heading text-4xl leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{copy}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button render={<Link href={href} />} className="h-12 rounded-full px-5">
            Book a conversation
          </Button>
          <Button render={<Link href="/" />} variant="outline" className="h-12 rounded-full px-5">
            Back to overview
          </Button>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem]">
        <Image src={image} alt={alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" priority />
      </div>
    </section>
  );
}
