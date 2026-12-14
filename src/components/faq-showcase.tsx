"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

export type FaqEntry = {
  q: string;
  a: string;
  topic: string;
};

export function FaqShowcase({
  eyebrow,
  title,
  copy,
  items,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  items: FaqEntry[];
}) {
  const topics = useMemo(() => ["All", ...Array.from(new Set(items.map((item) => item.topic)))], [items]);
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(items[0]?.q ?? "");
  const answerRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const topicMatch = topic === "All" || item.topic === topic;
      const textMatch = !needle || item.q.toLowerCase().includes(needle) || item.a.toLowerCase().includes(needle);
      return topicMatch && textMatch;
    });
  }, [items, query, topic]);

  const active = visible.find((item) => item.q === open) ?? visible[0];

  useEffect(() => {
    const node = answerRef.current;
    if (!node || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [active]);

  return (
    <section className="relative overflow-hidden bg-[#0c3c3c] py-16 text-white">
      <div className="pointer-events-none absolute -left-16 top-10 size-64 rounded-full bg-[#d4b06a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 size-72 rounded-full bg-[#1f6b5c]/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">{eyebrow}</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/75">{copy}</p>

          <label className="mt-6 block text-sm font-medium text-white/80">
            Search questions
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try scholarship, visa, or IELTS"
              className="mt-2 h-12 w-full rounded-full border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/45 focus:border-[#d4b06a]"
            />
          </label>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Question topics">
            {topics.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={topic === item}
                onClick={() => setTopic(item)}
                className={`min-h-10 rounded-full px-3 text-sm font-semibold transition-colors ${
                  topic === item ? "bg-[#d4b06a] text-[#0c3c3c]" : "bg-white/10 text-white hover:bg-white/15"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-6 hidden rounded-[1.6rem] border border-white/10 bg-white/5 p-6 lg:block">
            {active ? (
              <div ref={answerRef} aria-live="polite">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b06a]">{active.topic}</p>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{active.q}</h3>
                <p className="mt-3 text-sm leading-7 text-white/80">{active.a}</p>
              </div>
            ) : (
              <p className="text-sm leading-6 text-white/75">No question matches that search. Try a shorter word, or choose All.</p>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm text-white/65" aria-live="polite">
            {visible.length} {visible.length === 1 ? "question" : "questions"}
          </p>
          {visible.length === 0 ? (
            <p className="rounded-[1.4rem] border border-dashed border-white/20 px-5 py-8 text-sm leading-6 text-white/75 lg:hidden">
              No question matches that search. Try a shorter word, or choose All.
            </p>
          ) : (
            <ul className="space-y-2">
              {visible.map((item, index) => {
                const selected = active?.q === item.q;
                return (
                  <li key={item.q}>
                    <button
                      type="button"
                      aria-expanded={selected}
                      onClick={() => setOpen(item.q)}
                      className={`flex w-full items-start gap-3 rounded-[1.2rem] border px-4 py-4 text-left transition-colors ${
                        selected
                          ? "border-[#d4b06a] bg-[#f7f4ee] text-[#0c3c3c]"
                          : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      <span className={`mt-0.5 text-sm font-bold ${selected ? "text-[#9a7840]" : "text-[#d4b06a]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span className="block text-base font-bold leading-6">{item.q}</span>
                        <span className={`mt-1 block text-xs ${selected ? "text-[#6d5224]" : "text-white/55"}`}>{item.topic}</span>
                        {selected ? (
                          <span className="mt-3 block text-sm font-normal leading-6 text-[#3d524e] lg:hidden">{item.a}</span>
                        ) : null}
                      </span>
                      <span
                        aria-hidden
                        className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-lg leading-none transition-transform ${
                          selected ? "rotate-45 bg-[#0c3c3c] text-[#d4b06a]" : "bg-white/10 text-[#d4b06a]"
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export const homeFaqs: FaqEntry[] = [
  {
    topic: "Getting started",
    q: "When should planning start?",
    a: "Many families start 12 to 18 months before the intended intake, then check each university deadline.",
  },
  {
    topic: "Getting started",
    q: "Who is counselling for?",
    a: "Students after Class 10 and Class 12, graduates choosing a master's path, and families comparing India, online study, and overseas options. Professionals considering a career change can also book a session.",
  },
  {
    topic: "Getting started",
    q: "Can parents join the first conversation?",
    a: "Yes. The first call is meant to be shared. Bring mark sheets if you have them, plus a rough budget and the countries or courses already under discussion.",
  },
  {
    topic: "Counselling",
    q: "What happens in a NeuroGlyph-MBA session?",
    a: "The career architect work uses dermatoglyphics and psychometric tools to describe learning style, strengths, and possible directions. A counsellor then turns that reading into a practical plan. Sessions are offered offline and in person from Panipat.",
  },
  {
    topic: "Counselling",
    q: "Do you only place students overseas?",
    a: "No. Alongside study abroad, the team supports MBBS abroad, Indian campus admissions, online degrees, IELTS preparation, and an online test series.",
  },
  {
    topic: "Study abroad",
    q: "Is studying abroad worth it?",
    a: "It depends on goals, budget, and course. Benefits and costs should be weighed honestly. No outcome is guaranteed.",
  },
  {
    topic: "Study abroad",
    q: "Is IELTS always required?",
    a: "Often, but requirements vary by university, course, and country. Some institutions accept other proof of English.",
  },
  {
    topic: "Costs and visas",
    q: "Is a scholarship guaranteed?",
    a: "No. Scholarships depend on each provider's criteria and should be applied for only through official channels. Never pay anyone to secure a scholarship.",
  },
  {
    topic: "Costs and visas",
    q: "Can the team promise a visa?",
    a: "No. Guidance covers documents and preparation. Universities and governments make the decisions.",
  },
  {
    topic: "Costs and visas",
    q: "What belongs in the total cost?",
    a: "Tuition plus living costs, insurance, travel, visa fees, and a reserve. Exchange rates, annual fee increases, and proof-of-funds rules should also be confirmed.",
  },
  {
    topic: "Booking",
    q: "How do I book?",
    a: "Use the enquiry form, call +91 99964 75223, or message the same number on WhatsApp. The Panipat office is open Monday to Saturday, 10:00 am to 6:00 pm.",
  },
];
