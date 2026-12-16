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

function namedUniversities(names: string[]) {
  if (!names.length) return "We still confirm the current university names with you before an application.";
  if (names.length === 1) return `The university named on our site is ${names[0]}.`;
  return `The universities named on our site are ${names.slice(0, -1).join(", ")} and ${names.at(-1)}.`;
}

export function siteAdvice(question: string, visitor?: { name?: string; interest?: string; location?: string }) {
  const text = question.toLowerCase();
  const country = countries.find(
    (item) => text.includes(item.name.toLowerCase()) || text.includes(item.slug.split("-").join(" ")),
  );

  if (country) {
    const universities = namedUniversities(country.universities);
    if (/fee|fees|cost|tuition|kharcha|expensive|budget/.test(text) && country.facts) {
      return `For ${country.name}, the range on our site is tuition ${country.facts.tuition} Living costs are ${country.facts.living} That is a published range, not a quote for your family. ${universities}`;
    }
    if (/university|universities|college|campus|which/.test(text)) {
      return `${universities} ${country.industry} We match these to your marks before any form is filled.`;
    }
    if (/visa|work|job|after/.test(text) && country.facts) {
      return `While studying in ${country.name}, the note on our site says: ${country.facts.work} After the degree: ${country.facts.postStudy} A visa is decided by the embassy, not by us.`;
    }
    if (/when|intake|session|month/.test(text) && country.facts?.intakes) {
      return `The intakes listed for ${country.name} are ${country.facts.intakes}. Your marks and the course decide which one you can aim for.`;
    }
    const courseLine = country.facts ? ` Courses families often ask about: ${country.facts.courses}.` : "";
    return `Yes, we guide students for ${country.name}. ${country.why} ${country.industry}${courseLine} ${universities} If you tell me your class and the subject you want, I can make this more specific.`;
  }

  if (/what is ielts|ielts kya|meaning of ielts/.test(text)) {
    return "IELTS is an English test. Many universities ask for it before they give an offer. The score they want depends on the course, so there is no single passing mark. We coach for it online, aimed at the score your chosen universities ask for.";
  }
  if (/ielts|toefl|pte|english test/.test(text)) {
    return "We prepare students for IELTS online. The practice is built around the score your universities ask for, not one general target. Tell me the country and course, and I can say what to focus on.";
  }
  if (/loan|finance|fund/.test(text)) {
    return "Yes, we can help with an education loan. It is extra support: we help the family collect papers and compare options. The course and country still come first, and the bank makes the loan decision.";
  }
  if (/ticket|flight/.test(text)) {
    return "We can help book the ticket once the admission and visa plan is ready. It is extra support, not something we do before the university and visa papers are clear.";
  }
  if (/hostel|hotel|accommodation|stay|room/.test(text)) {
    return "We can help arrange a hostel or hotel for the first weeks after you reach. That comes after the admission is in place, so you know which city you are going to.";
  }
  if (/mbbs|medical|doctor|medicine/.test(text)) {
    return "For medicine, we start with whether the university is recognised, what the full cost looks like, and how the hospital training works. We do this for India and for study abroad. We do not promise a seat. Parents can sit in the first conversation.";
  }
  if (/career|architect|counsell|class 10|class 12|stream|after 12|after 10/.test(text)) {
    return "After class 10 or 12, we first look at your subjects, how you learn, and the kind of work you want. The country comes after that. Bring your mark sheet if you have it. Parents are welcome on the first call.";
  }
  if (/india|online|distance/.test(text)) {
    return "You do not have to go abroad. We also help with recognised colleges in India, and with online or distance courses when staying closer to home is the better plan.";
  }
  if (/visa|passport/.test(text)) {
    return "We prepare the student-visa file with your family, using the papers that country asks for. The embassy decides yes or no. We cannot promise a visa.";
  }
  if (/contact|phone|call|whatsapp|email|office|address|where|hour|timing/.test(text)) {
    const place = visitor?.location ? ` You are in ${visitor.location}.` : "";
    return `Our office is at ${site.address}. We are open ${site.hours}. Call or WhatsApp ${site.phone}, or email ${site.workEmail}.${place}`;
  }

  const interest = visitor?.interest ? ` You told us you are asking about ${visitor.interest}.` : "";
  return `Tell me the country, the course, or the worry you have, and I will answer that directly.${interest} I can talk about universities we list, IELTS, medicine, study in India, and help with a loan, ticket, or first stay. I will not guess a fee or a visa result.`;
}
