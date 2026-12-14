"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { readShortlist, writeShortlist } from "@/components/save-country";

export type CompareCountry = {
  slug: string;
  name: string;
  flag: string;
  universitiesListed: number;
  intakes?: string;
  tuition?: string;
  living?: string;
  language?: string;
  work?: string;
  courses?: string;
};

export function CountryCompare({ countries }: { countries: CompareCountry[] }) {
  const withNotes = countries.filter((country) => country.tuition);
  const [picked, setPicked] = useState<string[]>(["uk", "canada", "germany"]);
  const selected = picked
    .map((slug) => countries.find((country) => country.slug === slug))
    .filter((country): country is CompareCountry => Boolean(country));

  function toggle(slug: string) {
    setPicked((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= 3) return [...current.slice(1), slug];
      return [...current, slug];
    });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {withNotes.map((country) => (
          <button
            key={country.slug}
            type="button"
            aria-pressed={picked.includes(country.slug)}
            onClick={() => toggle(country.slug)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm ${
              picked.includes(country.slug) ? "border-[#0c3c3c] bg-[#0c3c3c] text-white" : "border-border bg-white"
            }`}
          >
            <Image src={country.flag} alt="" width={22} height={14} className="h-3.5 w-5 rounded-[2px] object-cover" />
            {country.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Choose up to three destinations. Figures are planning notes, not a fee quote.</p>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="border-b border-border py-3 pr-4 font-semibold">Compare</th>
              {selected.map((country) => (
                <th key={country.slug} className="border-b border-border px-3 py-3 font-semibold">
                  <Link href={`/study-abroad/${country.slug}`} className="text-primary hover:underline">
                    {country.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Universities listed", (country: CompareCountry) => String(country.universitiesListed)],
              ["Intakes", (country: CompareCountry) => country.intakes ?? "Confirm for the programme"],
              ["Tuition", (country: CompareCountry) => country.tuition ?? "Ask for current fees"],
              ["Living costs", (country: CompareCountry) => country.living ?? "Ask for current costs"],
              ["Language", (country: CompareCountry) => country.language ?? "Depends on the course"],
              ["Work during study", (country: CompareCountry) => country.work ?? "Check the visa rules"],
              ["Popular courses", (country: CompareCountry) => country.courses ?? "Depends on the university list"],
            ].map(([label, read]) => (
              <tr key={label as string}>
                <th className="border-b border-border py-3 pr-4 align-top font-medium">{label as string}</th>
                {selected.map((country) => (
                  <td key={country.slug} className="border-b border-border px-3 py-3 align-top text-muted-foreground">
                    {(read as (country: CompareCountry) => string)(country)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CostPlanner() {
  const [values, setValues] = useState({
    years: "2",
    tuition: "",
    living: "",
    insurance: "",
    travel: "",
    visa: "",
    reserve: "",
  });

  const total = useMemo(() => {
    const years = Number(values.years) || 0;
    const tuition = Number(values.tuition) || 0;
    const living = Number(values.living) || 0;
    const insurance = Number(values.insurance) || 0;
    const travel = Number(values.travel) || 0;
    const visa = Number(values.visa) || 0;
    const reserve = Number(values.reserve) || 0;
    return years * (tuition + living + insurance) + travel + visa + reserve;
  }, [values]);

  const fields: Array<[keyof typeof values, string]> = [
    ["years", "Years of study"],
    ["tuition", "Tuition for one year (₹)"],
    ["living", "Living costs for one year (₹)"],
    ["insurance", "Insurance for one year (₹)"],
    ["travel", "Travel (₹)"],
    ["visa", "Visa and application fees (₹)"],
    ["reserve", "Emergency reserve (₹)"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map(([name, label]) => (
          <label key={name} className="text-sm font-medium">
            {label}
            <input
              inputMode="decimal"
              value={values[name]}
              onChange={(event) => setValues((current) => ({ ...current, [name]: event.target.value }))}
              className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm"
            />
          </label>
        ))}
      </div>
      <div className="rounded-[1.4rem] bg-[#0c3c3c] p-6 text-white">
        <p className="text-xs uppercase tracking-[0.16em] text-[#d4b06a]">Planning total</p>
        <p className="mt-3 text-4xl font-bold text-[#f0d7a4]" aria-live="polite">
          ₹{Math.round(total).toLocaleString("en-IN")}
        </p>
        <p className="mt-3 text-sm leading-6 text-white/75">
          This adds yearly tuition, living costs, and insurance across the years entered, then adds travel, visa fees, and a reserve. Confirm current figures with the university before relying on the total.
        </p>
      </div>
    </div>
  );
}

const checks = [
  "The course is chosen for the student's goal, not only for the country.",
  "The budget includes tuition, living costs, insurance, travel, and a reserve.",
  "Marks, subjects, and language requirements have been checked for the target course.",
  "Recognition of the institution has been checked on an official source.",
  "Visa and work rules have been checked on the destination government's website.",
  "A plan after graduation has been discussed without assuming a job or residency.",
];

export function ReadyCheck() {
  const [done, setDone] = useState<boolean[]>(() => checks.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <div>
      <p className="text-sm font-medium" aria-live="polite">
        {count} of {checks.length} planning checks marked
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e4efeb]">
        <div className="h-full rounded-full bg-[#d4b06a]" style={{ width: `${(count / checks.length) * 100}%` }} />
      </div>
      <ul className="mt-4 space-y-2">
        {checks.map((item, index) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm leading-6">
              <input
                type="checkbox"
                className="mt-1 size-4"
                checked={done[index]}
                onChange={() =>
                  setDone((current) => current.map((value, itemIndex) => (itemIndex === index ? !value : value)))
                }
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ShortlistBoard({ countries }: { countries: CompareCountry[] }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setSlugs(readShortlist());
    sync();
    window.addEventListener("novo-shortlist", sync);
    return () => window.removeEventListener("novo-shortlist", sync);
  }, []);

  const saved = slugs
    .map((slug) => countries.find((country) => country.slug === slug))
    .filter((country): country is CompareCountry => Boolean(country));

  if (saved.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-white px-4 py-6 text-sm leading-6 text-muted-foreground">
        No country is saved yet. Open a country page and save it, and it will appear here on this device.
      </p>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {saved.map((country) => (
        <li key={country.slug} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3">
          <Link href={`/study-abroad/${country.slug}`} className="flex items-center gap-3 text-sm font-semibold">
            <Image src={country.flag} alt="" width={28} height={18} className="h-4 w-7 rounded-[2px] object-cover" />
            {country.name}
          </Link>
          <button
            type="button"
            className="text-sm font-semibold text-primary"
            onClick={() => writeShortlist(readShortlist().filter((item) => item !== country.slug))}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
