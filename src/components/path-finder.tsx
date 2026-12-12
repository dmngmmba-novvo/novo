"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stages = [
  { id: "school", label: "Class 8 to 10" },
  { id: "senior", label: "Class 11 to 12" },
  { id: "graduate", label: "Graduate" },
  { id: "working", label: "Working professional" },
] as const;

const goals = [
  { id: "clarity", label: "Career clarity" },
  { id: "abroad", label: "Study abroad" },
  { id: "medicine", label: "Medicine" },
  { id: "india", label: "Study in India" },
] as const;

const results: Record<string, { title: string; copy: string; href: string; cta: string }> = {
  "school-clarity": {
    title: "Start with a career blueprint",
    copy: "At this stage the useful work is understanding strengths, learning style, and subject choices before streams lock in.",
    href: "/career-counselling",
    cta: "See career architect",
  },
  "school-abroad": {
    title: "Map the path before applications",
    copy: "Overseas study can wait until the academic profile is clearer. A counselling session sets subjects and exams that keep later options open.",
    href: "/career-counselling",
    cta: "Plan the school years",
  },
  "school-medicine": {
    title: "Check aptitude before a medical route",
    copy: "Medicine is a long commitment. Counselling helps families see whether the interest and stamina match, then which exam path to prepare.",
    href: "/career-counselling",
    cta: "Book career counselling",
  },
  "school-india": {
    title: "Choose subjects with the degree in mind",
    copy: "Indian campus options are easier to compare once stream, city preference, and budget are written down.",
    href: "/indian-campus",
    cta: "See Indian campus support",
  },
  "senior-clarity": {
    title: "Turn marks and interests into a shortlist",
    copy: "Class 11 and 12 is when course names start to matter. The career architect session produces a written direction, not a single slogan.",
    href: "/career-counselling",
    cta: "See career architect",
  },
  "senior-abroad": {
    title: "Build the overseas shortlist early",
    copy: "Country, course, IELTS timing, and budget should be decided together. The study abroad desk covers shortlisting through departure.",
    href: "/study-abroad",
    cta: "See study abroad",
  },
  "senior-medicine": {
    title: "Compare MBBS routes with clear eyes",
    copy: "Look at recognition, clinical exposure, language, fees, and the path back to practice. Medical counselling starts with those questions.",
    href: "/mbbs-abroad",
    cta: "See MBBS abroad",
  },
  "senior-india": {
    title: "Match campus, course, and city",
    copy: "Private, deemed, and online programmes can sit beside a plan to study later. Admissions support covers the application itself.",
    href: "/indian-campus",
    cta: "See Indian campus",
  },
  "graduate-clarity": {
    title: "Use a structured career review",
    copy: "Graduates often need a decision between a job, a master's, and a change of field. Psychometric work plus counselling is the right first meeting.",
    href: "/career-counselling",
    cta: "See career architect",
  },
  "graduate-abroad": {
    title: "Shortlist master's programmes by profile",
    copy: "The team matches country and university to academics, budget, and career intent, then supports the SOP, scholarship, and visa stages.",
    href: "/study-abroad",
    cta: "See study abroad",
  },
  "graduate-medicine": {
    title: "Review medical study options carefully",
    copy: "If medicine is still the goal, the conversation covers eligibility, recognised universities, and the practical cost of the full course.",
    href: "/mbbs-abroad",
    cta: "See MBBS abroad",
  },
  "graduate-india": {
    title: "Compare Indian and online degrees",
    copy: "A campus MBA, MCA, or specialist programme can be the better fit. Online degrees are available when work or location makes that wiser.",
    href: "/indian-campus",
    cta: "See Indian campus",
  },
  "working-clarity": {
    title: "A career change needs a clear brief",
    copy: "Professionals use counselling to test a new direction against strengths, finances, and the time a qualification will take.",
    href: "/career-counselling",
    cta: "See career architect",
  },
  "working-abroad": {
    title: "Plan a master's around work",
    copy: "Study abroad for professionals depends on timing, funding, and whether the degree opens the role you want next.",
    href: "/study-abroad",
    cta: "See study abroad",
  },
  "working-medicine": {
    title: "Medical study is rarely a side decision",
    copy: "If you are considering a medical qualification later, start with eligibility and recognition before any application.",
    href: "/mbbs-abroad",
    cta: "See MBBS abroad",
  },
  "working-india": {
    title: "Online study may fit a working week",
    copy: "Indian campus and online programmes can be compared by recognition, schedule, and the role they support.",
    href: "/indian-campus",
    cta: "See Indian campus",
  },
};

export function PathFinder() {
  const [stage, setStage] = useState<(typeof stages)[number]["id"]>("senior");
  const [goal, setGoal] = useState<(typeof goals)[number]["id"]>("abroad");
  const result = useMemo(() => results[`${stage}-${goal}`], [stage, goal]);

  return (
    <div className="grid gap-6 rounded-[1.6rem] border border-border bg-card p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Path finder</p>
        <h2 className="mt-2 font-heading text-3xl tracking-tight sm:text-4xl">
          Where should the first conversation start?
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Choose a stage and a goal. The suggestion is a starting point for a counsellor, not an admission decision.
        </p>
        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Current stage</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {stages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStage(item.id)}
                aria-pressed={stage === item.id}
                className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
                  stage === item.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-white hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="text-sm font-medium">What matters most right now</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {goals.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGoal(item.id)}
                aria-pressed={goal === item.id}
                className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
                  goal === item.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-white hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col justify-between rounded-[1.2rem] bg-teal-deep p-6 text-[#f6f3ec]">
        <div aria-live="polite">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-soft">Suggested start</p>
          <h3 className="mt-3 font-heading text-3xl leading-tight">{result.title}</h3>
          <p className="mt-3 text-sm leading-6 text-[#f6f3ec]/80">{result.copy}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            render={<Link href={result.href} />}
            className="h-11 rounded-full bg-gold px-4 text-[#1a1408] hover:bg-gold/90"
          >
            {result.cta}
          </Button>
          <Button
            render={<Link href="/contact" />}
            variant="outline"
            className="h-11 rounded-full border-white/30 bg-transparent px-4 text-[#f6f3ec] hover:bg-white/10 hover:text-white"
          >
            Talk it through
          </Button>
        </div>
      </div>
    </div>
  );
}
