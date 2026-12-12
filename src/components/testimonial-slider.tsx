"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Button } from "@/components/ui/button";

const portraits = [
  "/images/services/career-architect.jpg",
  "/images/services/study-abroad-service.jpg",
];

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = testimonials[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || media.matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      className="overflow-hidden rounded-[2rem] bg-[#0c3c3c] text-white shadow-[0_30px_70px_-40px_rgba(12,60,60,0.9)]"
      onMouseEnter={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      aria-labelledby="testimonials-heading"
    >
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative min-h-64">
          <Image
            src={portraits[index] ?? portraits[0]}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 36vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c3c3c] via-[#0c3c3c]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0c3c3c]/20 lg:to-[#0c3c3c]" />
          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4b06a]">{item.role}</p>
            <p className="mt-1 text-2xl font-bold">{item.name}</p>
          </div>
        </div>
        <div className="relative p-6 sm:p-10">
          <Quote className="absolute right-6 top-6 size-16 text-[#d4b06a]/30 sm:right-10 sm:top-8" aria-hidden />
          <p id="testimonials-heading" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4b06a]">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">What students said about the guidance.</h2>
          <blockquote className="mt-6">
            <p className="font-heading text-2xl leading-snug text-white sm:text-3xl">“{item.quote}”</p>
            <footer className="mt-6 flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-[#d4b06a] text-sm font-bold text-[#0c3c3c]">
                {item.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-semibold">{item.name}</span>
                <span className="text-sm text-white/70">{item.role}</span>
              </span>
            </footer>
          </blockquote>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {testimonials.map((entry, entryIndex) => (
              <button
                key={entry.name}
                type="button"
                onClick={() => setIndex(entryIndex)}
                className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
                  entryIndex === index
                    ? "border-[#d4b06a] bg-white/12"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
                aria-pressed={entryIndex === index}
              >
                <span className="block text-sm font-semibold">{entry.name}</span>
                <span className="mt-1 block text-xs text-white/70">{entry.role}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              className="size-11 rounded-full border-white/20 bg-white text-[#0c3c3c]"
              aria-label="Previous testimonial"
              onClick={() => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length)}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              className="size-11 rounded-full border-white/20 bg-white text-[#0c3c3c]"
              aria-label="Next testimonial"
              onClick={() => setIndex((current) => (current + 1) % testimonials.length)}
            >
              <ChevronRight />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              className="size-11 rounded-full border-white/20 bg-white text-[#0c3c3c]"
              aria-label={paused ? "Play testimonials" : "Pause testimonials"}
              aria-pressed={paused}
              onClick={() => setPaused((current) => !current)}
            >
              {paused ? <Play /> : <Pause />}
            </Button>
            <p className="ml-2 text-sm text-white/70" aria-live="polite">
              {index + 1} of {testimonials.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
