export type DestinationFacts = {
  intakes?: string;
  summary: string;
  culture: string;
  language: string;
  tuition: string;
  living: string;
  work: string;
  postStudy: string;
  courses: string;
};

export const destinationFacts: Record<string, DestinationFacts> = {
  australia: {
    intakes: "February and July",
    summary: "Applied learning, research, and established links to Asia-Pacific industries.",
    culture: "Multicultural and outdoors-oriented, with a climate that ranges from tropical to temperate. Mining, healthcare, agriculture, and technology are strong sectors.",
    language: "English. IELTS is often 6.0–7.0, depending on the course.",
    tuition: "About ₹14–25 lakh a year.",
    living: "About ₹12–20 lakh a year. City and accommodation make a major difference.",
    work: "Generally up to 48 hours a fortnight while the course is in session. Conditions and exceptions apply.",
    postStudy: "The Temporary Graduate visa (subclass 485) is generally 2–3 years for eligible higher-education graduates. Specific rules apply to Indian nationals and qualification types.",
    courses: "Mining engineering, cybersecurity, nursing, public health, and renewable energy.",
  },
  canada: {
    intakes: "September, January, and May",
    summary: "Multicultural cities, research universities, and career-focused programmes.",
    culture: "Diverse communities, with cold winters in many regions. Technology, logistics, healthcare, and natural resources are common study-linked sectors.",
    language: "English or French. IELTS is commonly 6.0–6.5 or higher, depending on the programme.",
    tuition: "About ₹10–30 lakh a year. Professional programmes can cost more.",
    living: "About ₹10–18 lakh a year, or higher in expensive cities.",
    work: "Eligible students may work up to 24 hours a week off campus during academic sessions, and full-time during scheduled breaks.",
    postStudy: "A post-graduation work permit may be available for eligible graduates. Duration depends on the programme and eligibility, and some graduates qualify for up to 3 years.",
    courses: "Cloud computing, supply chain management, nursing and health administration, data analytics, and engineering.",
  },
  finland: {
    intakes: "August or September, and January for some programmes",
    summary: "Technology, clean energy, design, and research-driven education.",
    culture: "A safe, education-oriented society with long cold winters. Strengths include gaming, telecom, clean technology, and design.",
    language: "English-taught degrees commonly accept IELTS, TOEFL, or PTE. Finnish or Swedish can broaden work options.",
    tuition: "About ₹8–18 lakh a year for many non-EU/EEA English-taught degrees.",
    living: "About ₹9–13 lakh a year.",
    work: "An average of up to 30 hours a week under current rules, subject to applicable conditions.",
    postStudy: "Eligible graduates may apply for a residence permit to look for work or start a business, for up to 2 years.",
    courses: "Software engineering, gaming and interactive media, clean energy, data science, and product and industrial design.",
  },
  france: {
    intakes: "September",
    summary: "A strong destination for business, luxury, energy, design, and cultural industries.",
    culture: "Rich arts and food culture, with a climate that varies by region. Aerospace, energy, luxury goods, and entrepreneurship are notable sectors.",
    language: "French is important for many programmes. English-taught degrees may accept IELTS or TOEFL.",
    tuition: "Public-university fees can be relatively low, subject to nationality and exemptions. Private institutions often cost about ₹5–18 lakh a year.",
    living: "About ₹8–15 lakh a year. Paris generally costs more.",
    work: "Up to 964 hours a year for eligible international students, subject to current rules.",
    postStudy: "Eligible master's-level graduates may qualify for a job-search or business-creation residence route. Duration and eligibility must be checked.",
    courses: "Energy and sustainability, luxury brand management, entrepreneurship, aerospace engineering, and hospitality and culinary arts.",
  },
  germany: {
    intakes: "October, with other intakes on some programmes",
    summary: "Engineering strength, research, and Europe's manufacturing and mobility industries.",
    culture: "Structured international student cities, with cool winters and mild summers. Automotive, industrial, and green-tech sectors are strong.",
    language: "German for many programmes. English-taught courses may require IELTS or TOEFL, often IELTS 6.0–6.5. German-taught courses require German proficiency at C1.",
    tuition: "Public universities may charge low tuition. Private programmes can be ₹12 lakh or more a year.",
    living: "About ₹11–14 lakh a year.",
    work: "Generally 140 full days or 280 half-days a year, with alternative rules for some students.",
    postStudy: "Up to 18 months to seek qualified employment after a qualifying German degree.",
    courses: "Mechanical engineering, automotive and mobility, robotics, renewable energy, and computer science.",
  },
  ireland: {
    intakes: "September and January",
    summary: "A European base for technology, pharmaceuticals, and financial services.",
    culture: "English-speaking and internationally connected, with a mild, rainy climate. Technology and pharmaceutical employers are a major draw.",
    language: "English. IELTS is often 6.0–6.5, depending on the institution.",
    tuition: "About ₹9–32 lakh a year.",
    living: "About ₹9–15 lakh a year. Dublin may be higher.",
    work: "Eligible non-EEA students generally work 20 hours a week during term and 40 hours during designated holiday periods.",
    postStudy: "The Third Level Graduate Programme is typically 12 months for eligible Level 8 graduates and up to 24 months for eligible Level 9 and above.",
    courses: "Software engineering, data analytics, pharmaceutical science, fintech, and biotechnology.",
  },
  italy: {
    intakes: "September, October, and February",
    summary: "Historic universities, design excellence, manufacturing, and culture.",
    culture: "Strong heritage in art, food, and architecture, with a Mediterranean climate in many areas. Fashion, design, automotive, and manufacturing are common sectors.",
    language: "Italian for many degrees. English-taught programmes may require IELTS or TOEFL.",
    tuition: "Public institutions often cost about ₹2–10 lakh a year. Private institutions may cost more.",
    living: "About ₹7–13 lakh a year. Milan and other major cities can be higher.",
    work: "Generally up to 20 hours a week, within annual limits and subject to permit conditions.",
    postStudy: "Graduates may be able to convert residence status for work if they are eligible and meet the applicable requirements.",
    courses: "Fashion and luxury management, architecture, automotive engineering, product design, and culinary arts and hospitality.",
  },
  malaysia: {
    intakes: "September and February",
    summary: "A comparatively accessible Asian study destination with international campuses and regional links.",
    culture: "Multicultural, with a tropical climate year-round. Education, Islamic finance, manufacturing, and digital sectors are growing.",
    language: "IELTS is often 5.5–6.5, depending on the course.",
    tuition: "About ₹4–12 lakh a year.",
    living: "About ₹3–7 lakh a year.",
    work: "Limited part-time work may be allowed during semester breaks or holidays, subject to approval and current restrictions.",
    postStudy: "Graduate Pass eligibility and duration depend on current immigration rules and nationality. Confirm before applying.",
    courses: "Business and finance, computer science, engineering, hospitality and tourism, and logistics and supply chain.",
  },
  malta: {
    summary: "An English-speaking Mediterranean option with links to tourism and European services.",
    culture: "A Mediterranean lifestyle and historic towns, with hot summers and mild winters. Tourism, gaming, financial services, and maritime activity are notable.",
    language: "English and Maltese. IELTS is commonly around 5.5–6.5, depending on the institution.",
    tuition: "About ₹6–15 lakh a year, depending on the programme and provider.",
    living: "About ₹7–12 lakh a year.",
    work: "Eligible non-EU students may work subject to permit conditions and applicable restrictions, commonly after an initial period of study.",
    postStudy: "There is no single automatic duration for all graduates. Residence and work options depend on the qualification and permit eligibility.",
    courses: "Hospitality management, tourism, gaming and digital media, finance, and maritime and logistics.",
  },
  netherlands: {
    intakes: "September and February",
    summary: "English-taught degrees, international business, and innovation-led industries.",
    culture: "International and cycling-oriented, with cool, wet winters and mild summers. Logistics, agritech, semiconductors, and sustainable design are strong sectors.",
    language: "English. IELTS is often 6.0–7.0, depending on the programme.",
    tuition: "About ₹8–28 lakh a year for many non-EEA programmes.",
    living: "About ₹11–18 lakh a year.",
    work: "Typically up to 16 hours a week during the academic year, or full-time in June, July, and August. Employer work-permit rules apply.",
    postStudy: "An orientation-year residence permit may allow eligible graduates to stay for up to 1 year.",
    courses: "Logistics and supply chain, data science, agritech, semiconductor engineering, and sustainable business.",
  },
  "new-zealand": {
    intakes: "February and July",
    summary: "Practical education in a nature-rich, innovation-focused environment.",
    culture: "Multicultural, with Māori heritage and a temperate but regionally varied climate. Agriculture, environmental science, tourism, and technology are common sectors.",
    language: "English. IELTS is typically 6.0–6.5.",
    tuition: "About ₹10–23 lakh a year.",
    living: "About ₹10–13 lakh a year as a planning estimate. City and accommodation affect totals.",
    work: "Eligible student visas may allow up to 25 hours a week. Check the visa conditions.",
    postStudy: "A post-study work visa of up to 3 years, depending on the qualification and eligibility.",
    courses: "Agriculture and food technology, environmental science, information technology, nursing, and tourism and hospitality.",
  },
  singapore: {
    summary: "A regional centre for finance, technology, trade, and Asian business.",
    culture: "Multicultural and multilingual, hot and humid year-round, and a hub for finance, logistics, biotech, and technology.",
    language: "IELTS or TOEFL requirements of about 5.5–7.0 vary by institution.",
    tuition: "About ₹15–40 lakh a year, depending on the institution and any subsidies.",
    living: "About ₹8–18 lakh a year. Accommodation is a key cost.",
    work: "Eligible Student's Pass holders at approved institutions may work up to 16 hours a week during term, under the applicable conditions.",
    postStudy: "There is no universal automatic post-study work period. Options depend on the institution, immigration status, and eligibility.",
    courses: "Finance and fintech, artificial intelligence, supply chain and logistics, biomedical science, and entrepreneurship.",
  },
  dubai: {
    summary: "A global business and innovation hub connecting Asia, Europe, and the Middle East.",
    culture: "International and expatriate-rich, with very hot summers and mild winters. Trade, aviation, finance, tourism, and technology are prominent.",
    language: "English is widely used in international universities. IELTS is often 5.0–6.5, depending on the course.",
    tuition: "About ₹8–25 lakh a year.",
    living: "About ₹8–18 lakh a year. Accommodation and lifestyle are major variables.",
    work: "Student employment or internships require the relevant legal permission and may depend on free-zone, employer, or visa rules.",
    postStudy: "There is no universal graduate work visa. Options depend on a job offer, sponsorship, and eligibility for the relevant residence route.",
    courses: "Innovation and entrepreneurship, global trade, finance and fintech, AI and cybersecurity, and hospitality and tourism.",
  },
  uk: {
    intakes: "September, January, and May",
    summary: "Established universities, shorter master's routes, and global finance and creative industries.",
    culture: "Multicultural, generally temperate and rainy, with strong finance, law, healthcare, and creative sectors.",
    language: "IELTS 6.0–7.0, or CEFR B2 through an approved test.",
    tuition: "About ₹11–23 lakh a year.",
    living: "About ₹12–19 lakh a year in London, and about ₹9–14 lakh outside London.",
    work: "Usually up to 20 hours a week during term for eligible degree-level students.",
    postStudy: "The Graduate route is 18 months. Doctoral graduates generally receive 3 years.",
    courses: "Business analytics, finance, law, digital media, and public health.",
  },
  usa: {
    intakes: "Fall, spring, and summer",
    summary: "Innovation, research, entrepreneurship, and a broad range of universities.",
    culture: "Diverse campus culture, with a climate that varies widely. Technology, finance, healthcare, and aerospace are major sectors.",
    language: "English. IELTS is typically 6.0–7.0. SAT, GRE, or GMAT depend on the programme.",
    tuition: "About ₹17–39 lakh a year.",
    living: "About ₹8–25 lakh a year, depending on the city.",
    work: "Eligible F-1 students may work 20 hours a week on campus during term.",
    postStudy: "Optional Practical Training is 12 months, with a 24-month extension for eligible STEM graduates.",
    courses: "AI and data science, computer science, fintech, biotechnology, and aerospace engineering.",
  },
};

export const studyBenefits = [
  "Access to programmes and specialisations that may not be offered at home.",
  "Exposure to different cultures and learning environments.",
  "Greater independence and a wider global perspective.",
  "Opportunities to build an international network.",
];

export const studyLimits = [
  "Tuition and living costs can be significant, and exchange rates change.",
  "Visa, work, and post-study rules differ by country and can change.",
  "Living far from family and adapting to a new system takes effort.",
  "A foreign degree does not guarantee a job, a salary, or residency.",
];

export const familyQuestions = [
  ["What do I want to study, and why?", "Choose the course for your goals, not only the country."],
  ["What is our total budget?", "Include tuition, living costs, insurance, travel, and a reserve."],
  ["Do I meet the entry requirements?", "Marks, subjects, and language tests vary by university."],
  ["Is the institution recognised?", "Verify accreditation and recognition from official sources."],
  ["What are the visa and work rules?", "Check the government immigration website of each country."],
  ["What is my plan after graduation?", "Think about return, further study, or work, without assuming any outcome."],
];

export const profileAreas = [
  "Academic background, including current class or degree, board or university, marks, and year of passing.",
  "Previous qualifications such as diplomas, certifications, internships, projects, and work experience.",
  "Subjects the student enjoys enough to study for several years.",
  "Career aspirations, and what draws the student to those fields.",
  "Preferred destinations and the reasons, such as cost, language, climate, or community.",
  "Financial resources, including budget, savings, loan plans, and scholarship needs.",
  "Strengths and subjects that need support.",
  "Language tests taken or planned, such as IELTS, TOEFL, or PTE, and any scores.",
  "Preferred learning environment: campus size, theory or practical study, and city or town.",
  "Long-term objectives for the next 5 to 10 years.",
  "Family expectations, and where the family is open to other options.",
  "Personal constraints such as health, food, distance from home, safety, and timing.",
];

export const evaluationParameters = [
  ["Aptitude and budget", "Natural strengths matched with the family's financial capacity."],
  ["Industry relevance", "How long the field is likely to stay in demand as AI and automation change work."],
  ["Academic return", "Institution standing, lab access, and graduate outcomes."],
  ["Visa and work laws", "Post-study options such as OPT, post-study work, and Blue Cards, as each country allows."],
  ["Global mobility", "Pathways to longer-term work and residence, as each country's rules permit."],
];

export const admissionSteps = [
  "Clarify goals, interests, budget, and timeline.",
  "Review the profile with a counsellor.",
  "Shortlist courses and countries that fit the profile.",
  "Check which language and entrance tests each course asks for.",
  "Build a university shortlist of aspirational, realistic, and conservative choices.",
  "Collect and verify records early.",
  "Submit applications before each university deadline.",
  "Write the statement of purpose and request references.",
  "Read offer conditions, fees, and deadlines carefully.",
  "Confirm tuition, living costs, and sources of funds.",
  "Accept and pay a deposit only as stated in the official offer letter.",
  "Apply for the visa on the official government portal.",
  "Arrange insurance and accommodation as the university and visa require.",
  "Plan travel, money, health, and orientation before departure.",
  "Register, enrol, and connect with support services after arrival.",
];

export const applicationDocuments = [
  "Valid passport",
  "Academic transcripts and certificates",
  "Language test score report, if required",
  "Statement of purpose or personal statement",
  "Letters of recommendation, if required",
  "CV or resume, if required",
  "Portfolio, for design and arts courses",
  "Passport-size photographs as specified",
];

export const visaDocuments = [
  "Offer letter or confirmation of enrolment",
  "Proof of funds and bank statements",
  "Sponsor documents and income proof",
  "Education loan sanction letter, if applicable",
  "Health insurance and medical examination, if required",
  "Police clearance, if required",
  "Accommodation details",
  "Visa application form and fee receipt",
];

export const costItems = [
  "Tuition fee, per year multiplied by the number of years",
  "Living costs: rent, food, and transport",
  "Health insurance",
  "Visa and application fees",
  "Travel to and from India",
  "Books, laptop, and course materials",
  "Language tests and document costs",
  "An emergency reserve",
];

export const fundingSources = [
  "Family savings",
  "An education loan from a bank, after checking eligibility and terms",
  "Scholarships and fee waivers, applied for only through official channels",
  "Part-time work, where the country's rules allow it",
];

export const policyUpdates = [
  "Canada's 2026 study-permit planning figure is about 408,000 permits.",
  "The UK Graduate route moves from 2 years to 18 months for applications from 1 January 2027.",
  "France's visa funds rise from EUR 615 to EUR 877.50 per month from 1 August 2026.",
  "New Zealand adds a 6-month Short-term Graduate Work Visa from 16 November 2026.",
];

export const bookletFaqs = [
  {
    q: "Is studying abroad worth it?",
    a: "It depends on goals, budget, and course. Benefits and costs should be weighed honestly. No outcome is guaranteed.",
  },
  {
    q: "How early should a family start?",
    a: "Many families start 12 to 18 months before the intended intake. Each university sets its own deadlines.",
  },
  {
    q: "Is IELTS, TOEFL, or PTE always required?",
    a: "Often, but requirements vary by university, course, and country. Some institutions accept other proof of English.",
  },
  {
    q: "What scores are needed?",
    a: "Each programme sets its own minimums. Confirm them for the chosen course.",
  },
  {
    q: "Can a student get a scholarship?",
    a: "Some scholarships are available, based on each provider's criteria. Apply through official channels only, and never pay anyone to secure a scholarship.",
  },
  {
    q: "What belongs in the total cost?",
    a: "Tuition plus living costs, insurance, travel, visa fees, and a reserve. Exchange rates, annual fee increases, and proof-of-funds rules should also be confirmed.",
  },
  {
    q: "Can students work while studying?",
    a: "Rules differ by country and visa, and they change over time. Check the official government site for the destination.",
  },
  {
    q: "What about work after studying?",
    a: "Post-study options differ by country and course and are never guaranteed. Confirm them on official sources.",
  },
  {
    q: "How do visas work?",
    a: "The student applies on the official government portal, with the university offer and proof of funding.",
  },
  {
    q: "How many universities should a student apply to?",
    a: "A balanced list of aspirational, realistic, and conservative choices is a planning guide, not a rule. A common pattern is 1 or 2 aspirational, 2 or 3 realistic, and 1 or 2 conservative applications.",
  },
  {
    q: "Are all universities recognised?",
    a: "Not necessarily for every purpose. Accreditation and recognition should be verified on official sources.",
  },
  {
    q: "What if an application is refused?",
    a: "Ask for feedback where it is available, review alternatives, and consider the next intake.",
  },
  {
    q: "How can families avoid scams?",
    a: "Use official websites, never pay unofficial agents who promise admission or a visa, and keep receipts.",
  },
  {
    q: "Does NovvoEduversity guarantee admission or a visa?",
    a: "No. The team helps compare options, plan documents and funding, and prepare applications. Decisions rest with universities and governments. Admission, scholarships, visas, and jobs are not guaranteed.",
  },
];

export const careerStages = [
  ["Ages 6 and above", "Early awakening", "Discover how a child learns, without pressure, by identifying visual, auditory, or kinesthetic preferences and natural sensory strengths."],
  ["Ages 13 to 18", "Stream alignment", "Choose among science, commerce, and humanities, and match exam choices such as JEE, NEET, CUET, and CLAT to the student's strengths."],
  ["Ages 18 to 25", "Higher education", "Select undergraduate, postgraduate, or global study, and map specialisations to sectors that are growing."],
  ["Ages 25 and above", "Career pivot", "For mid-career professionals and managers, realign strengths, build AI skills, and plan a leadership transition."],
];

export const reportCovers = [
  "Brain dominance, including analytical left-brain tendencies and creative right-brain tendencies.",
  "Total fingerprint ridge count and lobe mapping, used as indicators linked to learning capacity and sensory preference.",
  "ATD angle, used as an indicator of learning sensitivity and stress response.",
  "IQ, emotional quotient, creativity quotient, and adversity quotient.",
  "DISC behavioural profile: dominant, influential, steady, or compliant style.",
  "Visual, auditory, or kinesthetic learning style.",
  "Howard Gardner's eight intelligences, from linguistic and logical-mathematical through interpersonal and intrapersonal.",
  "Aptitude and extracurricular graphs, plus career trajectory notes reviewed by a counsellor.",
  "Suitable academic streams, subject combinations, and a personalised study and exam strategy.",
];

export const domesticRoutes = [
  ["Liberal arts and commerce", "CUET, IPMAT, and NPAT. Institutions families often compare include Delhi University, the IIM integrated programmes, NMIMS, and Christ. Support can include seat-matrix review and preference-sheet planning."],
  ["Engineering and technology", "JEE Main and Advanced, BITSAT, and state CETs. Families compare IITs, NITs, BITS, and state or private universities, including branch versus college and counselling cut-offs."],
  ["Law and public policy", "CLAT, AILET, and LSAT India. Institutions often compared include the national law universities, Symbiosis, and Jindal Global Law School."],
  ["Management after graduation", "CAT, XAT, NMAT, and SNAP. Families compare the IIMs, XLRI, and other business schools, with profile review and group-discussion or interview preparation."],
];

export const medicalChecks = [
  "Current eligibility and NEET requirements for Indian students, checked on the National Medical Commission website.",
  "Whether the institution and its degree are recognised for the student's purpose.",
  "Language of instruction, clinical training location, and internship rules.",
  "Full cost, including tuition, hostel, food, insurance, visa, and travel.",
  "Presence of the university in the WHO and FAIMER World Directory of Medical Schools.",
];

export const medicalDestinations = [
  ["Russia", "Often compared for high patient volume in clinical training."],
  ["Georgia", "Often compared for a European academic framework."],
  ["Kazakhstan", "Often compared for modern laboratory simulation."],
  ["Uzbekistan", "Often compared for developing medical infrastructure."],
];
