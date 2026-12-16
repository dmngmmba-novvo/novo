import { Star } from "lucide-react";
import { testimonials } from "@/lib/content";

const tones = ["#0c3c3c", "#1f6b5c", "#9a7840", "#3d6b62", "#6d5224", "#24564c"];

function ReviewCard({
  item,
  index,
  hidden,
}: {
  item: (typeof testimonials)[number];
  index: number;
  hidden?: boolean;
}) {
  return (
    <article
      aria-hidden={hidden || undefined}
      className="rounded-2xl border border-[#e6e0d4] bg-white p-5 shadow-[0_8px_30px_rgba(12,60,60,0.06)]"
    >
      <div className="mb-3 flex gap-0.5" aria-label={hidden ? undefined : "Five star note"}>
        {Array.from({ length: 5 }).map((_, star) => (
          <Star key={star} className="size-3.5 fill-[#e2b340] text-[#e2b340]" aria-hidden />
        ))}
      </div>
      <p className="text-sm leading-6 text-[#243833]">“{item.quote}”</p>
      <div className="mt-4 flex items-center gap-3">
        <span
          className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: tones[index % tones.length] }}
          aria-hidden
        >
          {item.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <span>
          <span className="block text-sm font-semibold text-[#142422]">{item.name}</span>
          <span className="block text-xs text-[#6d7c77]">{item.role}</span>
        </span>
      </div>
    </article>
  );
}

function ReviewColumn({
  items,
  reverse,
  className,
}: {
  items: Array<(typeof testimonials)[number] & { index: number }>;
  reverse?: boolean;
  className?: string;
}) {
  const group = [...items, ...items, ...items];
  const loop = [...group, ...group];
  return (
    <div className={`relative h-[520px] overflow-hidden md:h-[640px] ${className ?? ""}`}>
      <div className={`flex w-full flex-col gap-4 ${reverse ? "review-track-reverse" : "review-track"}`}>
        {loop.map((item, index) => (
          <ReviewCard key={`${item.name}-${index}`} item={item} index={item.index} hidden={index >= group.length} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialSlider() {
  const indexed = testimonials.map((item, index) => ({ ...item, index }));
  const columns = [0, 1, 2].map((column) => indexed.filter((_, index) => index % 3 === column));

  return (
    <section aria-labelledby="testimonials-heading">
      <div className="rise mx-auto mb-8 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1f6b5c]">Success stories</p>
        <h2 id="testimonials-heading" className="mt-2 text-3xl tracking-tight text-[#142422] sm:text-4xl">
          Families who started with a counselling conversation.
        </h2>
        <span className="draw-rule mx-auto mt-3 block h-1 w-12 rounded-full bg-[#d4b06a]" />
        <p className="mt-3 text-sm leading-6 text-[#4d5f5a]">
          Notes from counselling, study abroad, IELTS, and admissions conversations.
        </p>
      </div>

      <div className="review-motion review-wall relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <ReviewColumn items={columns[0]} className="hidden md:block" />
          <ReviewColumn items={columns[1]} reverse className="hidden md:block" />
          <ReviewColumn items={columns[2]} className="hidden md:block" />
          <ReviewColumn items={indexed} className="md:hidden" />
        </div>
      </div>

      <div className="review-static mx-auto hidden max-w-6xl gap-4 md:grid-cols-3">
        {indexed.map((item) => (
          <ReviewCard key={item.name} item={item} index={item.index} />
        ))}
      </div>
    </section>
  );
}
