export type BranchCampus = {
  slug: string;
  name: string;
  city: string;
  country: string;
  image: string;
  summary: string;
  highlights: string[];
  programmes: string[];
  fees: string[];
  notes: string[];
};

export const branchCampuses: BranchCampus[] = [
  {
    slug: "illinois-tech-mumbai",
    name: "Illinois Tech",
    city: "Mumbai",
    country: "United States",
    image: "/images/branch-campuses/illinois-tech-mumbai.jpg",
    summary: "A Chicago technology university with a Mumbai campus, marked as UGC approved, for 2027 admissions.",
    highlights: [
      "Listed in the top 100 in the United States, first in Illinois, and 22nd in the United States.",
      "The poster cites graduate salaries to Chicago and best social mobility, with TIME/Statista 2026 and the Wall Street Journal / College Pulse 2026.",
    ],
    programmes: [
      "Undergraduate: B.S. Artificial Intelligence, B.S. Computer Science, B.S. Business Administration, and B.S. Business and Information Technology.",
      "Postgraduate: M.A.S. Artificial Intelligence, M.S. Computer Science with an AI focus, M.A.S. Data Science, and M.B.A.",
    ],
    fees: [
      "Undergraduate tuition is about ₹12–14 lakh a year.",
      "Graduate tuition is about ₹10–12 lakh a year.",
      "Scholarships cover up to 30% of the total across the four-year undergraduate journey, and up to 20% across the two-year graduate journey.",
    ],
    notes: [
      "SAT is optional for undergraduate admission. GMAT or GRE is not required for the M.B.A.",
      "Undergraduate study can include short-term study at the Chicago campus. The graduate pathway includes summer internships.",
      "A 1+1 study-abroad route is listed among the global opportunities.",
    ],
  },
  {
    slug: "aberdeen-mumbai",
    name: "University of Aberdeen",
    city: "Mumbai",
    country: "United Kingdom",
    image: "/images/branch-campuses/aberdeen-mumbai.jpg",
    summary: "A UK university founded in 1495, with a Mumbai campus marked as UGC approved, for 2027 admissions.",
    highlights: [
      "18th in the UK in the Guardian University Guide 2026.",
      "In the top 250 of the THE World University Rankings 2026, and 288th in the QS World University Rankings 2027.",
    ],
    programmes: [
      "BSc (Hons) Computing Science",
      "BSc (Hons) Data Science",
      "Business Management MA (Hons)",
      "MSc Artificial Intelligence",
      "MBA",
    ],
    fees: [
      "Undergraduate fees are ₹10 lakh a year for domestic students and ₹11 lakh a year for international students.",
      "MSc Artificial Intelligence is ₹12 lakh a year for domestic students and ₹13.2 lakh a year for international students.",
      "MBA is ₹15 lakh a year for domestic students and ₹16.5 lakh a year for international students.",
      "The undergraduate merit scholarship is ₹1.5–2.5 lakh a year. The MBA scholarship is ₹3 lakh a year. The MSc AI scholarship is ₹2 lakh.",
    ],
    notes: [
      "Undergraduate students may study a semester in Scotland during Year 2.",
      "Eligible students may enter Year 2 and complete the Honours degree in 3 years. This is a merit-based opportunity.",
    ],
  },
  {
    slug: "bristol-mumbai",
    name: "University of Bristol",
    city: "Mumbai",
    country: "United Kingdom",
    image: "/images/branch-campuses/bristol-mumbai.jpg",
    summary: "The University of Bristol Mumbai Enterprise Campus, for 2027 admissions.",
    highlights: [
      "A top 10 UK university, and 57th in the world in the QS World Rankings 2027.",
      "A Russell Group university, named AI University of the Year 2024 at the National AI Awards.",
    ],
    programmes: [
      "BSc Data Science, with an intake of 30.",
      "MSc Finance and Investment, with an intake of 75.",
      "MSc Financial Technology and Data Science, with an intake of 60.",
    ],
    fees: [
      "BSc Data Science tuition is ₹11,00,000 a year for domestic students and ₹13,00,000 a year for international students.",
      "MSc Finance and Investment tuition is ₹18,00,000 a year for domestic students and ₹20,00,000 a year for international students.",
      "MSc Financial Technology and Data Science tuition is ₹18,00,000 a year for domestic students and ₹20,00,000 a year for international students.",
    ],
    notes: [
      "The Think Big India Scholarship offers full or partial tuition funding for eligible Indian students at the Mumbai campus.",
      "The Future Leaders Scholarship offers up to ₹10 lakh toward postgraduate tuition for young professionals with 2–4 years of relevant work experience.",
      "The Chief Minister of Maharashtra’s Scholarship offers a 100% tuition fee waiver every year for outstanding students from Maharashtra state board schools, plus further financial support and an internship with the Chief Minister’s Office. Further details are to be announced.",
      "Selected students may access global mobility opportunities to study at the Bristol campus in the UK.",
    ],
  },
  {
    slug: "liverpool-bengaluru",
    name: "University of Liverpool",
    city: "Bengaluru",
    country: "United Kingdom",
    image: "/images/branch-campuses/liverpool-bengaluru.jpg",
    summary: "University of Liverpool Bengaluru, at Alembic City, Whitefield, with 2027 prospectus highlights.",
    highlights: [
      "139th globally in the QS World University Rankings 2027.",
      "A Russell Group university, with TEF Gold for teaching.",
      "Listed among the top 20 most targeted UK universities by graduate employers.",
    ],
    programmes: [
      "Undergraduate, 3 years: Computer Science BSc, Computer Science with Software Development BSc, Biomedical Sciences BSc, Business Management BA, Accounting and Finance BSc, and Game Design BSc.",
      "Postgraduate, 1 year: Computer Science MSc and Accounting and Finance MSc.",
    ],
    fees: [
      "Undergraduate tuition is ₹11.5 lakh a year for domestic students and ₹13 lakh a year for international students.",
      "Postgraduate tuition is ₹15 lakh a year for domestic students and ₹17 lakh a year for international students.",
      "Merit-based and needs-based scholarships are planned. Details are to be announced.",
    ],
    notes: [
      "Undergraduate applicants typically need Class XII at 75% or above.",
      "Postgraduate applicants typically need a bachelor’s degree at 55% or above.",
      "English is typically Standard XII English at 70% or above, or an equivalent.",
      "Global opportunities include study visits, summer schools, and short study programmes.",
    ],
  },
  {
    slug: "york-mumbai",
    name: "University of York",
    city: "Mumbai",
    country: "United Kingdom",
    image: "/images/branch-campuses/york-mumbai.jpg",
    summary: "University of York Mumbai, for 2027 admissions.",
    highlights: [
      "Joint 154th globally in the THE World University Rankings 2026.",
      "158th globally in the QS World University Rankings 2027.",
      "75th in the world for Arts and Humanities in QS by Subject 2025.",
    ],
    programmes: [
      "BA (Hons) Business and Management, intake 60.",
      "BSc (Hons) Computer Science, intake 30.",
      "BSc (Hons) Computer Science with Artificial Intelligence, intake 30.",
      "BSc (Hons) Computer Science with Cyber Security, intake 30.",
      "BA (Hons) Business of the Creative Industries, intake 30.",
      "MSc Artificial Intelligence, intake 30.",
      "MSc Management, intake 80.",
      "MSc Finance, intake 60.",
    ],
    fees: [
      "Undergraduate annual tuition is ₹12.5 lakh for domestic students and ₹14 lakh for international students.",
      "Postgraduate annual tuition is ₹15–16.5 lakh for domestic students and ₹17–18.5 lakh for international students.",
      "Scholarship details are to be announced.",
    ],
    notes: [
      "Undergraduate applicants need 70–75% in Class XII, depending on the course. Computer science pathways require strong Maths.",
      "Postgraduate applicants need a bachelor’s degree with 60% or above. Finance requires a quantitative background. AI requires a relevant B.E., B.Tech, B.Sc, or BCA.",
      "English, or IELTS 6.5 overall, is required.",
      "The degree is linked with Mumbai, York, and Greece. Study includes placements, live projects, and built-in internships.",
    ],
  },
  {
    slug: "victoria-india",
    name: "Victoria University",
    city: "Gurugram",
    country: "Australia",
    image: "/images/branch-campuses/victoria-india.jpg",
    summary: "Victoria University India, at Candor TechSpace, Sector 21, Gurugram, Delhi NCR, with a start date of July 2027.",
    highlights: [
      "In the top 3% of universities worldwide.",
      "More than 300,000 alumni worldwide.",
      "In the top 500 for Business and Economics, and the top 400 for Computer Science.",
    ],
    programmes: [
      "Bachelor of Business, 70 seats, 3 years.",
      "Bachelor of Information Technology, 20 seats, 3 years.",
      "Bachelor of Data Science, 30 seats, 3 years.",
      "Bachelor of Cyber Security, 20 seats, 3 years.",
      "MBA (Global), 50 seats, 2 years.",
      "Master of Applied Information Technology, 20 seats, 2 years.",
    ],
    fees: [
      "Undergraduate fees are ₹11,00,000 a year for domestic students and ₹13,20,000 a year for international students.",
      "Postgraduate fees are ₹13,50,000 a year for domestic students and ₹16,50,000 a year for international students.",
      "Merit scholarships and education loan assistance are available.",
    ],
    notes: [
      "The VU Block Model teaches one subject at a time: 4-week blocks for undergraduate study and 8-week blocks for postgraduate study.",
      "Classes are listed as 3-hour sessions, 3 days a week, with a 94% outstanding pass rate.",
      "Global mobility opportunities in Melbourne are listed.",
    ],
  },
];
