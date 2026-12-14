import { Star } from "lucide-react";
import { testimonials } from "@/lib/content";

const tones = ["#0c3c3c", "#1f6b5c", "#9a7840", "#3d6b62", "#6d5224", "#24564c"];

export function TestimonialSlider() {
  return (
    <section aria-labelledby="testimonials-heading">
      <div className="mb-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1f6b5c]">Student notes</p>
        <h2 id="testimonials-heading" className="mt-2 text-3xl tracking-tight text-[#142422] sm:text-4xl">
          What students and families say about the guidance.
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#4d5f5a]">
          Notes from counselling, study abroad, IELTS, and admissions conversations.
        </p>
      </div>
      <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
        {testimonials.map((item, index) => (
          <article
            key={item.name}
            className="mb-4 break-inside-avoid rounded-2xl border border-[#e6e0d4] bg-white p-5 shadow-[0_10px_30px_-24px_rgba(12,60,60,0.45)]"
          >
            <div className="flex gap-1" aria-label="Five star note">
              {Array.from({ length: 5 }).map((_, star) => (
                <Star key={star} className="size-3.5 fill-[#e2b340] text-[#e2b340]" aria-hidden />
              ))}
            </div>
            <p className="mt-3 text-sm leading-6 text-[#243833]">“{item.quote}”</p>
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
        ))}
      </div>
    </section>
  );
}
