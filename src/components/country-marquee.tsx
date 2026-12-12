import { destinations } from "@/lib/content";

export function CountryMarquee() {
  const names = destinations.map((item) => item.name);
  const loop = [...names, ...names];

  return (
    <div className="overflow-hidden border-y border-border bg-teal-deep py-4 text-[#f6f3ec]" aria-hidden>
      <div className="marquee-track flex w-max gap-8 will-change-transform">
        {loop.map((name, index) => (
          <span key={`${name}-${index}`} className="flex items-center gap-8 whitespace-nowrap font-heading text-2xl">
            {name}
            <span className="size-1.5 rounded-full bg-gold" />
          </span>
        ))}
      </div>
      <p className="sr-only">Study destinations include {names.join(", ")}.</p>
    </div>
  );
}
