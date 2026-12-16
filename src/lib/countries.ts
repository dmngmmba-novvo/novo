import { bookletUniversities } from "@/lib/booklet-universities";
import { destinationFacts, type DestinationFacts } from "@/lib/booklet";

export type Country = {
  name: string;
  slug: string;
  flag: string;
  universitiesListed: number;
  inTab: boolean;
  brief: boolean;
  photo?: string;
  industry: string;
  why: string;
  universities: string[];
  facts?: DestinationFacts;
};

function usableUniversity(name: string) {
  if (name.length > 78) return false;
  if (/language school|language package|language centre|all program|level 1|combined spanish/i.test(name)) return false;
  if (/guidance for aspiring|follow strict regulations|pathways compared|licensing checks|medical destinations|before you apply/i.test(name)) {
    return false;
  }
  return true;
}

function mergeUniversities(slug: string, existing: string[]) {
  const names: string[] = [];
  for (const name of [...existing, ...(bookletUniversities[slug] ?? [])]) {
    if (!usableUniversity(name)) continue;
    if (names.some((item) => item.toLowerCase() === name.toLowerCase())) continue;
    names.push(name);
    if (names.length === 5) break;
  }
  return names;
}

const photos: Record<string, string> = {
  australia: "/images/destinations/australia.jpg",
  canada: "/images/destinations/canada.jpg",
  germany: "/images/destinations/germany.jpg",
  ireland: "/images/destinations/ireland.jpg",
  italy: "/images/destinations/italy.jpg",
  singapore: "/images/destinations/singapore.jpg",
  uk: "/images/destinations/united-kingdom.jpg",
  usa: "/images/destinations/united-states.jpg",
  armenia: "/images/destinations/armenia.jpg",
  austria: "/images/destinations/austria.jpg",
  bangladesh: "/images/destinations/bangladesh.jpg",
  barbados: "/images/destinations/barbados.jpg",
  belgium: "/images/destinations/belgium.jpg",
  bulgaria: "/images/destinations/bulgaria.jpg",
  china: "/images/destinations/china.jpg",
  cyprus: "/images/destinations/cyprus.jpg",
  "czech-republic": "/images/destinations/czech-republic.jpg",
  denmark: "/images/destinations/denmark.jpg",
  dubai: "/images/destinations/dubai.jpg",
  fiji: "/images/destinations/fiji.jpg",
  finland: "/images/destinations/finland.jpg",
  france: "/images/destinations/france.jpg",
  georgia: "/images/destinations/georgia.jpg",
  greece: "/images/destinations/greece.jpg",
  hungary: "/images/destinations/hungary.jpg",
  indonesia: "/images/destinations/indonesia.jpg",
  japan: "/images/destinations/japan.jpg",
  kazakhstan: "/images/destinations/kazakhstan.jpg",
  kyrgyzstan: "/images/destinations/kyrgyzstan.jpg",
  latvia: "/images/destinations/latvia.jpg",
  lithuania: "/images/destinations/lithuania.jpg",
  luxembourg: "/images/destinations/luxembourg.jpg",
  malaysia: "/images/destinations/malaysia.jpg",
  malta: "/images/destinations/malta.jpg",
  mauritius: "/images/destinations/mauritius.jpg",
  nepal: "/images/destinations/nepal.jpg",
  netherlands: "/images/destinations/netherlands.jpg",
  "new-zealand": "/images/destinations/new-zealand.jpg",
  poland: "/images/destinations/poland.jpg",
  portugal: "/images/destinations/portugal.jpg",
  romania: "/images/destinations/romania.jpg",
  russia: "/images/destinations/russia.jpg",
  serbia: "/images/destinations/serbia.jpg",
  slovenia: "/images/destinations/slovenia.jpg",
  "south-korea": "/images/destinations/south-korea.jpg",
  spain: "/images/destinations/spain.jpg",
  sweden: "/images/destinations/sweden.jpg",
  switzerland: "/images/destinations/switzerland.jpg",
  thailand: "/images/destinations/thailand.jpg",
  turkey: "/images/destinations/turkey.jpg",
  uzbekistan: "/images/destinations/uzbekistan.jpg",
  vietnam: "/images/destinations/vietnam.jpg",
};

const universities: Record<string, string[]> = {
  armenia: ["Mkhitar Gosh Armenian-Russian International University"],
  australia: [
    "La Trobe University",
    "University of Melbourne",
    "UNSW",
    "University of Sydney",
    "Monash University",
  ],
  canada: ["University of Manitoba"],
  "czech-republic": ["VSB – Technical University of Ostrava", "Škoda Auto University"],
  finland: ["LUT University"],
  france: [
    "South Champagne Business School",
    "EDC Paris Business School",
    "EPITA",
    "NEOMA Business School",
    "KEDGE Business School",
  ],
  germany: [
    "GISMA University of Applied Sciences",
    "Munich Business School",
    "EU Business School",
    "Arden University Berlin",
    "SRH University",
  ],
  greece: ["Metropolitan College"],
  hungary: ["University of Debrecen"],
  ireland: ["Dublin City University", "Griffith College"],
  italy: ["POLIMI Graduate School of Management"],
  malta: ["Ascencia"],
  netherlands: ["University of Twente", "Haarlem University of Applied Sciences"],
  "new-zealand": [
    "University of Auckland",
    "Auckland University of Technology",
    "University of Canterbury",
    "University of Waikato",
    "University of Otago",
  ],
  singapore: ["Curtin Singapore"],
  dubai: [
    "Amity University",
    "Murdoch University",
    "Bath Spa University",
    "Rochester Institute of Technology",
    "Royal Roads University",
  ],
  uk: [
    "University of Strathclyde",
    "Aston University",
    "University of Birmingham",
    "University of Southampton",
    "Queen Mary University of London",
  ],
  usa: ["University at Buffalo"],
};

const briefs: Record<string, { industry: string; why: string }> = {
  armenia: {
    industry: "Medicine, engineering, and information technology are common study directions.",
    why: "A smaller destination can suit students who want a focused medical or technical programme and a simpler campus setting.",
  },
  australia: {
    industry: "Health, engineering, information technology, and business are frequent choices.",
    why: "Students often compare Australian universities for applied degrees, campus life, and pathways into health and technology.",
  },
  austria: {
    industry: "Engineering, music and arts, business, and applied sciences are often considered.",
    why: "Austria is compared by students looking at Central European study with a strong academic setting.",
  },
  belgium: {
    industry: "European studies, business, health, and engineering are common interests.",
    why: "Belgium is considered for programmes taught in an international European setting.",
  },
  canada: {
    industry: "Information technology, business, health support, and engineering diplomas and degrees.",
    why: "Canada is often compared for programme choice, co-op style study, and a wide set of universities and colleges.",
  },
  china: {
    industry: "Medicine, engineering, business, and language-linked programmes.",
    why: "China is considered for medical study and for universities with growing international programmes.",
  },
  "czech-republic": {
    industry: "Engineering, automotive study, medicine, and technical universities.",
    why: "Czech technical universities are compared by students looking at engineering and applied study in Europe.",
  },
  finland: {
    industry: "Technology, engineering, design, and applied university programmes.",
    why: "Finland is considered for practical technology degrees and a structured campus experience.",
  },
  france: {
    industry: "Business, management, engineering, fashion, and hospitality.",
    why: "France is often chosen for business schools and specialist programmes in design and management.",
  },
  germany: {
    industry: "Engineering, applied sciences, business, and English-taught master's degrees.",
    why: "Germany is compared for applied study, public and private universities, and technical careers.",
  },
  greece: {
    industry: "Business, hospitality, medicine-related study, and applied college programmes.",
    why: "Greece is considered for college pathways and programmes with a Mediterranean campus setting.",
  },
  hungary: {
    industry: "Medicine, dentistry, engineering, and health sciences.",
    why: "Hungary is often compared by families looking at medical and health programmes in Europe.",
  },
  ireland: {
    industry: "Technology, pharmacy, business, and postgraduate study.",
    why: "Ireland is considered for technology and business degrees and for English-taught study in Europe.",
  },
  italy: {
    industry: "Design, engineering, architecture, fashion, and management.",
    why: "Italy is chosen for design-led study as well as engineering and management programmes.",
  },
  japan: {
    industry: "Engineering, design, business, and technology.",
    why: "Japan is considered by students interested in technology, design, and a structured academic culture.",
  },
  malta: {
    industry: "Business, hospitality, information technology, and English-language study.",
    why: "Malta is compared for English-taught programmes in a smaller European setting.",
  },
  netherlands: {
    industry: "Engineering, applied sciences, business, and research universities.",
    why: "The Netherlands is considered for English-taught degrees and applied university programmes.",
  },
  "new-zealand": {
    industry: "Health, agriculture and environment, business, and information technology.",
    why: "New Zealand is compared for university study with a strong campus and applied-learning focus.",
  },
  spain: {
    industry: "Business, tourism, design, engineering, and language-linked study.",
    why: "Spain is considered for business and design programmes and for study in a large university system.",
  },
  dubai: {
    industry: "Business, hospitality, information technology, design, and international branch campuses.",
    why: "Dubai is compared for international university campuses and programmes close to business and design industries.",
  },
  uk: {
    industry: "Medicine, business, engineering, and taught master's degrees.",
    why: "The UK is often compared for shorter master's degrees, established universities, and a wide course choice.",
  },
  usa: {
    industry: "Undergraduate pathways, STEM master's degrees, business, and research programmes.",
    why: "The United States is considered for flexible degree structures and a large choice of universities.",
  },
};

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/united kingdom/, "uk")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const rows: Array<[string, string, number, boolean]> = [
  ["Armenia", "am", 2, true],
  ["Australia", "au", 50, true],
  ["Austria", "at", 2, true],
  ["Bangladesh", "bd", 40, true],
  ["Barbados", "bb", 1, true],
  ["Belgium", "be", 2, true],
  ["Bulgaria", "bg", 2, true],
  ["Canada", "ca", 120, true],
  ["China", "cn", 33, true],
  ["Cyprus", "cy", 6, true],
  ["Czech Republic", "cz", 6, true],
  ["Denmark", "dk", 1, false],
  ["Dubai", "ae", 19, true],
  ["Fiji", "fj", 1, false],
  ["Finland", "fi", 15, true],
  ["France", "fr", 81, true],
  ["Georgia", "ge", 24, true],
  ["Germany", "de", 41, true],
  ["Greece", "gr", 3, true],
  ["Hungary", "hu", 11, true],
  ["Indonesia", "id", 1, true],
  ["Ireland", "ie", 43, true],
  ["Italy", "it", 39, true],
  ["Japan", "jp", 5, false],
  ["Kazakhstan", "kz", 9, true],
  ["Kyrgyzstan", "kg", 6, true],
  ["Latvia", "lv", 10, true],
  ["Lithuania", "lt", 7, true],
  ["Luxembourg", "lu", 1, false],
  ["Malaysia", "my", 17, true],
  ["Malta", "mt", 14, true],
  ["Mauritius", "mu", 2, true],
  ["Nepal", "np", 24, true],
  ["Netherlands", "nl", 30, true],
  ["New Zealand", "nz", 15, true],
  ["Poland", "pl", 8, true],
  ["Portugal", "pt", 6, false],
  ["Romania", "ro", 9, true],
  ["Russia", "ru", 60, true],
  ["Serbia", "rs", 2, true],
  ["Singapore", "sg", 9, true],
  ["Slovenia", "si", 1, false],
  ["South Korea", "kr", 7, true],
  ["Spain", "es", 40, true],
  ["Sweden", "se", 8, true],
  ["Switzerland", "ch", 24, true],
  ["Thailand", "th", 2, false],
  ["Turkey", "tr", 1, false],
  ["UK", "gb", 154, true],
  ["USA", "us", 404, true],
  ["Uzbekistan", "uz", 15, true],
  ["Vietnam", "vn", 3, true],
];

const briefSlugs = new Set([
  "armenia",
  "australia",
  "austria",
  "belgium",
  "canada",
  "china",
  "czech-republic",
  "finland",
  "france",
  "germany",
  "greece",
  "hungary",
  "ireland",
  "italy",
  "japan",
  "malta",
  "netherlands",
  "new-zealand",
  "spain",
  "dubai",
  "uk",
  "usa",
]);

export const countries: Country[] = rows.map(([name, code, universitiesListed, inTab]) => {
  const slug = name === "UK" ? "uk" : name === "USA" ? "usa" : slugify(name);
  const brief = briefs[slug];
  return {
    name: name === "UK" ? "United Kingdom" : name === "USA" ? "United States" : name === "Dubai" ? "Dubai" : name,
    slug,
    flag: `/images/flags/${code}.png`,
    universitiesListed,
    inTab,
    brief: briefSlugs.has(slug),
    photo: photos[slug],
    industry:
      brief?.industry ??
      "Course choice depends on the university list for this destination. A counsellor can match the industry or subject to the student's profile.",
    why:
      brief?.why ??
      `${name === "UK" ? "The United Kingdom" : name} is on the study list. Ask for a current university shortlist before choosing this destination.`,
    universities: mergeUniversities(slug, universities[slug] ?? []),
    facts: destinationFacts[slug],
  };
});

export const tabCountries = countries.filter((country) => country.inTab);
export const briefCountries = countries.filter((country) => country.brief);
export const menuCountries = ["uk", "germany", "dubai", "ireland", "usa", "canada", "australia", "france"]
  .map((slug) => countries.find((country) => country.slug === slug))
  .filter((country): country is Country => Boolean(country));

export function getCountry(slug: string) {
  return countries.find((country) => country.slug === slug);
}
