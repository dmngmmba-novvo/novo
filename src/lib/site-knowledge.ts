import { countries } from "@/lib/countries";
import {
  addOnServices,
  audiences,
  consultancyOffers,
  faqs,
  firstVisit,
  qualityMarks,
  servicesOffered,
  site,
  stats,
  workflow,
} from "@/lib/content";

export function siteKnowledge() {
  const countryNotes = countries
    .map((country) => {
      const facts = country.facts;
      const universities = country.universities.length
        ? country.universities.join(", ")
        : "The page asks a counsellor to confirm the current university names.";
      const factLine = facts
        ? ` Intakes: ${facts.intakes ?? "not listed"}. Tuition note: ${facts.tuition}. Living note: ${facts.living}. Work note: ${facts.work}. After study: ${facts.postStudy}. Courses mentioned: ${facts.courses}.`
        : "";
      return `${country.name} (page /study-abroad/${country.slug}). ${country.industry} ${country.why} Universities named on the site: ${universities}.${factLine}`;
    })
    .join("\n");

  return [
    `${site.name} is a study-abroad and career counselling desk in Panipat.`,
    `Address: ${site.address}. Hours: ${site.hours}.`,
    `Phone and WhatsApp: ${site.phone}. Email: ${site.workEmail}.`,
    `A separate NeuroGlyph line is ${site.neuroPhone}, email ${site.neuroEmail}.`,
    `Published figures: ${stats.map((item) => `${item.value} ${item.label}`).join("; ")}.`,
    "Core services:",
    ...servicesOffered.map((item) => `${item.title} (${item.href}): ${item.copy}`),
    "Add-on services, offered alongside a study plan and not as the main service:",
    ...addOnServices.map((item) => `${item.title}: ${item.copy}`),
    "How a plan proceeds:",
    ...workflow.map((item) => `${item.step} ${item.title}: ${item.copy}`),
    "Consultancy areas:",
    ...consultancyOffers.map((item) => `${item.title} (${item.href}): ${item.copy}`),
    "Who the counselling is for:",
    ...audiences.map((item) => `${item.title}: ${item.copy}`),
    "A first visit:",
    ...firstVisit.map((item) => `${item.title}: ${item.copy}`),
    "Quality marks:",
    ...qualityMarks.map((item) => item),
    "Questions already answered on the site:",
    ...faqs.map((item) => `${item.q} ${item.a}`),
    "Destinations:",
    countryNotes,
  ].join("\n");
}

export function siteAdvice(question: string, visitor?: { name?: string; interest?: string; location?: string }) {
  const text = question.toLowerCase();
  const name = visitor?.name?.trim();
  const hello = name ? `${name}, ` : "";
  const interest = visitor?.interest ? ` You asked the desk about ${visitor.interest}.` : "";
  const place = visitor?.location ? ` You wrote from ${visitor.location}.` : "";

  const country = countries.find(
    (item) => text.includes(item.name.toLowerCase()) || text.includes(item.slug.split("-").join(" ")),
  );
  if (country) {
    const universities = country.universities.length
      ? ` The site currently names ${country.universities.join(", ")}.`
      : " The country page asks a counsellor to confirm the current university names.";
    const cost = country.facts
      ? ` The page notes tuition ${country.facts.tuition} and living costs ${country.facts.living}. Treat those as published ranges, not a quote.`
      : "";
    return `${hello}start with the ${country.name} page at /study-abroad/${country.slug}.${interest}${place} ${country.why}${universities}${cost} Bring recent mark sheets and a rough budget to the first call on ${site.phone}. Admission and a visa are not promised.`;
  }

  if (/ielts|toefl|pte|score|english test/.test(text)) {
    return `${hello}IELTS preparation on this site is online and aimed at the score the chosen universities ask for, not a generic target.${interest} Open /ielts, then tell the desk your current score and the universities you are comparing. Call ${site.phone} if you want the present plan.`;
  }
  if (/loan|finance|fund/.test(text)) {
    return `${hello}an education loan is an add-on, used when a family needs help gathering papers and comparing options.${interest} It sits beside the course and country choice, not instead of it. The desk can start that on ${site.phone} or ${site.workEmail}.`;
  }
  if (/ticket|flight|hostel|hotel|accommodation|stay/.test(text)) {
    return `${hello}ticket booking and a hostel or hotel stay abroad are add-on services for after the admission and visa plan is in place.${interest} Ask the desk to add them to the same plan. Phone ${site.phone}.`;
  }
  if (/mbbs|medical|doctor|medicine/.test(text)) {
    return `${hello}medical guidance starts with recognition, the full cost, and clinical training before any form is filled.${interest} Open /mbbs-abroad. Parents can join the first call. The desk does not promise a seat. Call ${site.phone}.`;
  }
  if (/career|architect|counsell|class 10|class 12|stream/.test(text)) {
    return `${hello}Career Architect counselling reads strengths, learning style, and direction before a course or country is chosen.${interest} It is the right start after Class 10 or Class 12, and for a graduate or a career change. Open /career-counselling and bring mark sheets if you have them. Office hours are ${site.hours}.`;
  }
  if (/india|online|distance/.test(text)) {
    return `${hello}India admissions cover recognised campuses closer to home, and online or distance programmes are discussed when staying in India is the better plan.${interest} Compare those on /indian-campus before treating a country abroad as the answer. Call ${site.phone}.`;
  }
  if (/visa|passport/.test(text)) {
    return `${hello}visa papers are prepared with the family from the destination's published requirements. The embassy makes the decision.${interest} Open /services for the usual student-visa papers, and bring the offer and funds proof to the desk. Phone ${site.phone}.`;
  }
  if (/contact|phone|call|whatsapp|email|office|address|hour/.test(text)) {
    return `${hello}the Panipat office is at ${site.address}, ${site.hours}. Call or WhatsApp ${site.phone}, or email ${site.workEmail}.${place}`;
  }

  return `${hello}I can help with the countries, universities, IELTS, Career Architect counselling, India and medical admissions, and the add-on loan, ticket, and stay support published on this site.${interest}${place} Tell me the country or course you are comparing, or call ${site.phone} for a personal reply. I will not guess a fee, a rank, or a visa result that the site does not state.`;
}
