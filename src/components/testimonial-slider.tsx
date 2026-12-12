"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Button } from "@/components/ui/button";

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
    <div
      className="rounded-[1.6rem] border border-border bg-[#ffdcd8] p-6 sm:p-10"
      onMouseEnter={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c2413a]">Testimonials</p>
      <blockquote className="mt-4 max-w-3xl">
        <p className="font-heading text-2xl leading-snug text-ink sm:text-4xl">“{item.quote}”</p>
        <footer className="mt-5 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{item.name}</span>
          <span> · {item.role}</span>
        </footer>
      </blockquote>
      <div className="mt-6 flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-11 rounded-full bg-card"
          aria-label="Previous testimonial"
          onClick={() => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length)}
        >
          <ChevronLeft />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-11 rounded-full bg-card"
          aria-label="Next testimonial"
          onClick={() => setIndex((current) => (current + 1) % testimonials.length)}
        >
          <ChevronRight />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-11 rounded-full bg-card"
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          aria-pressed={paused}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
        <p className="ml-2 text-sm text-muted-foreground" aria-live="polite">
          {index + 1} of {testimonials.length}
        </p>
      </div>
    </div>
  );
}
