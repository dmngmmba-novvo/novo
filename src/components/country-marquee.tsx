import Image from "next/image";
import { destinations } from "@/lib/content";

export function CountryMarquee() {
  const loop = [...destinations, ...destinations];

  return (
    <div className="overflow-hidden border-y border-border bg-teal-deep py-4">
      <div className="marquee-track flex w-max items-center gap-4 will-change-transform">
        {loop.map((item, index) => (
          <figure
            key={`${item.slug}-${index}`}
            className="relative h-24 w-40 shrink-0 overflow-hidden rounded-2xl border border-white/15 sm:h-28 sm:w-48"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="192px"
              loading="eager"
            />
            <Image
              src={item.flag}
              alt=""
              width={42}
              height={28}
              loading="eager"
              className="absolute bottom-2 left-2 h-6 w-9 rounded-sm object-cover shadow-sm ring-1 ring-white/70"
            />
          </figure>
        ))}
      </div>
      <p className="sr-only">
        Study destinations include {destinations.map((item) => item.name).join(", ")}.
      </p>
    </div>
  );
}
