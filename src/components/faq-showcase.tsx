"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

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

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const topicMatch = topic === "All" || item.topic === topic;
      const textMatch = !needle || item.q.toLowerCase().includes(needle) || item.a.toLowerCase().includes(needle);
      return topicMatch && textMatch;
    });
  }, [items, query, topic]);

  return (
    <section className="bg-[#f7f4ee] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-[#e0d8c8] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1f6b5c]">{eyebrow}</p>
            <h2 className="mt-2 text-3xl tracking-tight text-[#142422] sm:text-4xl">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#4d5f5a]">{copy}</p>
          </div>
          <label className="block w-full text-sm font-medium text-[#142422] lg:max-w-xs">
            Search questions
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by keyword"
              className="mt-2 h-11 w-full rounded-lg border border-[#ddd6c8] bg-white px-3 text-sm text-[#142422] outline-none placeholder:text-[#7a8a85] focus:border-[#1f6b5c]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Question topics">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={topic === item}
              onClick={() => {
                setTopic(item);
                setOpen("");
              }}
              className={`border-b-2 pb-1 text-sm font-semibold transition-colors ${
                topic === item
                  ? "border-[#c6a15a] text-[#0c3c3c]"
                  : "border-transparent text-[#4d5f5a] hover:text-[#0c3c3c]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "question" : "questions"}
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#e0d8c8] bg-white">
          {visible.length === 0 ? (
            <p className="px-5 py-8 text-sm leading-6 text-[#4d5f5a]">
              No question matches that search. Try a shorter word, or choose All.
            </p>
          ) : (
            <ul>
              {visible.map((item) => {
                const selected = open === item.q;
                const panelId = `faq-${item.q.replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase()}`;
                return (
                  <li key={item.q} className="border-b border-[#eee8dc] last:border-b-0">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={selected}
                        aria-controls={panelId}
                        onClick={() => setOpen(selected ? "" : item.q)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <span>
                          <span className="block text-base font-semibold leading-6 text-[#142422]">{item.q}</span>
                          <span className="mt-1 block text-xs font-medium text-[#6d7c77]">{item.topic}</span>
                        </span>
                        <ChevronDown
                          aria-hidden
                          className={`size-4 shrink-0 text-[#1f6b5c] transition-transform duration-200 ${selected ? "rotate-180" : ""}`}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-7 text-[#4d5f5a] sm:px-6">{item.a}</p>
                      </div>
                    </div>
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
