export const programAreas = [
  "All",
  "Technology",
  "Business",
  "Healthcare",
  "Design",
  "Finance",
  "Hospitality",
] as const;

export type ProgramArea = (typeof programAreas)[number];

export const studyPrograms = [
  {
    area: "Technology",
    title: "Applied artificial intelligence",
    level: "Undergraduate or master's",
    suits: "Students who enjoy logic, data, and building tools.",
    prepare: "Mathematics, a programming foundation, and a clear project interest.",
    href: "/career-counselling",
  },
  {
    area: "Technology",
    title: "Data analytics",
    level: "Bachelor's, master's, or diploma",
    suits: "Students who like finding patterns and explaining numbers.",
    prepare: "Statistics, spreadsheet skills, and examples of analysed work.",
    href: "/study-abroad",
  },
  {
    area: "Technology",
    title: "Software and computing",
    level: "Undergraduate or postgraduate",
    suits: "Students who want to design, code, and maintain digital products.",
    prepare: "Programming practice, problem solving, and a short portfolio.",
    href: "/indian-campus",
  },
  {
    area: "Business",
    title: "Business administration",
    level: "Bachelor's or MBA",
    suits: "Students aiming at management, operations, or a family business.",
    prepare: "Academic record, work exposure if available, and a career goal.",
    href: "/indian-campus",
  },
  {
    area: "Business",
    title: "International business",
    level: "Master's",
    suits: "Graduates who want markets, trade, and cross-border roles.",
    prepare: "A bachelor's record, language score where required, and a statement of purpose.",
    href: "/study-abroad",
  },
  {
    area: "Healthcare",
    title: "Medicine and clinical study",
    level: "MBBS or equivalent",
    suits: "Students prepared for a long course and later licensing steps.",
    prepare: "Science subjects, entrance readiness, recognition checks, and a full cost plan.",
    href: "/mbbs-abroad",
  },
  {
    area: "Healthcare",
    title: "Public health and allied health",
    level: "Bachelor's or master's",
    suits: "Students interested in care systems, community health, or clinical support.",
    prepare: "Relevant science background and the entry rules of the chosen programme.",
    href: "/career-counselling",
  },
  {
    area: "Design",
    title: "Design and visual communication",
    level: "Undergraduate or master's",
    suits: "Students who think visually and want a portfolio-led admission.",
    prepare: "A portfolio, design aptitude, and the language requirement of the course.",
    href: "/study-abroad",
  },
  {
    area: "Design",
    title: "Media and communication",
    level: "Bachelor's or master's",
    suits: "Students drawn to writing, production, or digital storytelling.",
    prepare: "Writing samples, a portfolio where asked, and subject fit.",
    href: "/indian-campus",
  },
  {
    area: "Finance",
    title: "Accounting and finance",
    level: "Bachelor's, master's, or professional route",
    suits: "Students who prefer structured analysis, reporting, and markets.",
    prepare: "Commerce or mathematics background, and the exam path if a professional route is chosen.",
    href: "/career-counselling",
  },
  {
    area: "Finance",
    title: "Fintech and business analytics",
    level: "Master's or diploma",
    suits: "Graduates who want finance combined with data tools.",
    prepare: "Quantitative comfort, a degree record, and examples of analytical work.",
    href: "/study-abroad",
  },
  {
    area: "Hospitality",
    title: "Hospitality and tourism management",
    level: "Diploma, bachelor's, or master's",
    suits: "Students who want hotel, travel, or guest-experience careers.",
    prepare: "Communication skills, internship interest, and the practical requirements of the programme.",
    href: "/study-abroad",
  },
] as const;

export const guidanceSteps = [
  {
    step: "01",
    title: "Choose a direction",
    copy: "Start with the subject area, the student's stage, and the kind of work they want later.",
  },
  {
    step: "02",
    title: "Check the preparation",
    copy: "Marks, subjects, language score, portfolio, and budget are reviewed before a course is shortlisted.",
  },
  {
    step: "03",
    title: "Compare the study route",
    copy: "India, online study, and overseas options are compared by recognition, duration, and cost.",
  },
  {
    step: "04",
    title: "Prepare the application",
    copy: "Documents, IELTS where required, and the application timeline are planned together.",
  },
];
