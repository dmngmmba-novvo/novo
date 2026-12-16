export const site = {
  name: "NovvoEduversity",
  phone: "+91 99964 75223",
  phoneHref: "tel:+919996475223",
  whatsapp: "https://wa.me/919996475223",
  neuroPhone: "+91 99961 55223",
  neuroPhoneHref: "tel:+919996155223",
  neuroEmail: "hello@neuroglyphmba.in",
  admissionsEmail: "novvoeduversity@gmail.com",
  workEmail: "novvoeduversity@gmail.com",
  linkedin: "https://in.linkedin.com/in/novo-eduversity-0481ba372",
  facebook: "https://www.facebook.com/novvoeduversitystudyabroad/",
  instagram: "https://www.instagram.com/novvoeduversity/",
  address: "23, 2nd Floor, Golden Complex, Gohana Road, Panipat-132103, Haryana, India",
  hours: "Monday to Saturday, 10:00 am to 6:00 pm",
};

export const nav = [
  { href: "/planner", label: "Planner" },
  { href: "/study-abroad", label: "Study abroad" },
  { href: "/international-branch-campus", label: "International branch campus" },
  { href: "/services", label: "Services" },
  { href: "/career-counselling", label: "Career architect" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const servicesOffered = [
  {
    title: "Career Architect",
    href: "/career-counselling",
    image: "/images/services/career-architect.jpg",
    alt: "A counsellor reviewing study options with a student and parent",
    copy: "NeuroGlyph-MBA counselling that reads strengths, learning style, and direction before a course is chosen.",
  },
  {
    title: "IELTS Preparation",
    href: "/ielts",
    image: "/images/services/ielts-prep.jpg",
    alt: "A student preparing for IELTS online with headphones",
    copy: "Online IELTS preparation aimed at the score the chosen universities ask for.",
  },
  {
    title: "Study Abroad",
    href: "/study-abroad",
    image: "/images/services/study-abroad-service.jpg",
    alt: "International students walking together on a university campus",
    copy: "Country and university shortlisting, applications, scholarships, visas, and departure briefing.",
  },
  {
    title: "India Admissions",
    href: "/indian-campus",
    image: "/images/services/india-admissions.jpg",
    alt: "Students arriving at an Indian university campus",
    copy: "Admissions support for recognised Indian campuses and programmes closer to home.",
  },
  {
    title: "Medical Admissions",
    href: "/mbbs-abroad",
    image: "/images/services/medical-admissions.jpg",
    alt: "Medical students walking through a teaching hospital corridor",
    copy: "Guidance for medical admissions in India and abroad, with recognition, fees, and clinical training discussed first.",
  },
  {
    title: "Online Courses",
    href: "/indian-campus",
    image: "/images/services/online-courses.jpg",
    alt: "A student attending an online course from home",
    copy: "Online and distance programmes, including business, computing, commerce, and specialist diplomas.",
  },
];

export const addOnServices = [
  {
    title: "Education loan",
    href: "/contact?interest=Education%20Loan",
    image: "/images/services/education-loan.jpg",
    alt: "A family reviewing education loan papers with a counsellor",
    copy: "Help gathering the papers and comparing loan options when a family needs funding support.",
  },
  {
    title: "Ticket booking",
    href: "/contact?interest=Ticket%20Booking",
    image: "/images/services/ticket-booking.jpg",
    alt: "A student with a passport and suitcase at an airport check-in desk",
    copy: "Travel booking support once the admission and visa plan is in place.",
  },
  {
    title: "Hostel or hotel booking abroad",
    href: "/contact?interest=Hostel%20or%20Hotel%20Booking",
    image: "/images/services/hostel-booking.jpg",
    alt: "A student room prepared for arrival abroad",
    copy: "Help arranging a hostel or hotel stay for the first weeks after arrival.",
  },
];

export const menuServices = [...servicesOffered, ...addOnServices];

export const workflow = [
  { step: "01", title: "Enquiry", copy: "Share the student's stage, preferred countries, and the service you need." },
  { step: "02", title: "Career Architect", copy: "Where counselling is the right start, strengths and direction are mapped before the shortlist." },
  { step: "03", title: "Country and university", copy: "Destinations are compared by subject, industry focus, and the universities currently listed." },
  { step: "04", title: "IELTS and documents", copy: "Online IELTS preparation and the application file move together." },
  { step: "05", title: "Admission and visa", copy: "Applications, offers, loan papers, and visa documents are followed through." },
  { step: "06", title: "Travel and stay", copy: "Ticket booking, hostel or hotel stay, and a pre-departure briefing close the plan." },
];

export const quickStarts = [
  {
    title: "Review courses",
    href: "/programs",
    copy: "Check which course fits the student’s interest, stage, and the score already in hand.",
  },
  {
    title: "Partner universities",
    href: "/study-abroad",
    copy: "Look through the destinations and universities currently listed for a side-by-side shortlist.",
  },
  {
    title: "Visa guidance",
    href: "/services#visa-services",
    copy: "See the student-visa papers a destination usually asks for before the file is prepared.",
  },
];

export const consultancyOffers = [
  {
    title: "Admission guidance",
    href: "/study-abroad",
    copy: "Choose a course and campus from the universities listed, then follow the application with the documents that university asks for.",
  },
  {
    title: "Study consultant guidance",
    href: "/career-counselling",
    copy: "A counsellor reads strengths, subjects, and direction before a country is treated as the answer.",
  },
  {
    title: "IELTS preparation",
    href: "/ielts",
    copy: "Online IELTS practice aimed at the score the chosen universities ask for, not a generic target.",
  },
  {
    title: "Finance assistance",
    href: "/contact?interest=Education%20Loan",
    copy: "Help gathering education-loan papers and comparing options when a family needs funding support.",
  },
  {
    title: "University selection",
    href: "/study-abroad",
    copy: "Shortlists built around academics, budget, subject, and the universities currently published for each country.",
  },
  {
    title: "Pre-departure session",
    href: "/services#pre-departure",
    copy: "A briefing on tickets, a first stay, airport transit, and what to carry once the admission plan is ready.",
  },
];

export const aboutPillars = [
  {
    title: "Realize the plan",
    copy: "Counselling starts with the student. A course and country come after strengths, budget, and stage are written down.",
  },
  {
    title: "Quality services",
    copy: "Study abroad, India admissions, medical pathways, IELTS, loans, and departure support stay on one desk.",
  },
  {
    title: "Guidance",
    copy: "Scholarship notes, applications, and visa papers follow published requirements. Outcomes are never promised.",
  },
];

export const qualityMarks = [
  "A named conversation before any application starts",
  "University options taken from the lists on this site",
  "Visa papers prepared with the family, with the decision left to the embassy",
  "Loan, ticket, and first-stay help when the offer is in place",
];

export const usps = [
  {
    title: "Career counselling shaped around the student",
    copy: "Academic background, interests, and career goals are understood first, then suitable study destinations are explored.",
  },
  {
    title: "Country and university choices, compared carefully",
    copy: "Countries, universities, courses, tuition, and scholarship options are compared so the family can decide with the facts in view.",
  },
  {
    title: "Guidance from application through to the visa",
    copy: "Support continues through university applications, documents, and visa preparation.",
  },
  {
    title: "Help that continues after the admission",
    copy: "Education loan guidance, travel planning, and accommodation arrangements stay available for the study journey.",
  },
];

export const interests = [
  "Career Architect",
  "IELTS Preparation",
  "Study Abroad",
  "International Branch Campus",
  "India Admissions",
  "Medical Admissions",
  "Online Courses",
  "Education Loan",
  "Ticket Booking",
  "Hostel or Hotel Booking",
  "Franchise",
];

export const stats = [
  { value: "25+", label: "Years of guidance" },
  { value: "41+", label: "Countries" },
  { value: "1,000+", label: "Universities" },
  { value: "50,000", label: "Courses mapped" },
];

export const destinations = [
  {
    name: "United Kingdom",
    slug: "united-kingdom",
    image: "/images/destinations/united-kingdom.png",
    flag: "/images/destinations/united-kingdom-flag.png",
    alt: "London skyline along the Thames, United Kingdom",
    note: "Russell Group shortlists, CAS guidance, and scholarship search.",
    courses: "Medicine, business, engineering, and taught master's degrees.",
  },
  {
    name: "United States",
    slug: "united-states",
    image: "/images/destinations/united-states.png",
    flag: "/images/destinations/united-states-flag.png",
    alt: "Empire State Building and the New York skyline, United States",
    note: "Profile building, SOP mentoring, and visa interview practice.",
    courses: "Undergraduate pathways, STEM master's, and research programmes.",
  },
  {
    name: "Canada",
    slug: "canada",
    image: "/images/destinations/canada.png",
    flag: "/images/destinations/canada-flag.png",
    alt: "Toronto skyline, Canada",
    note: "Programme matching with study-permit documentation support.",
    courses: "Diplomas, bachelor's degrees, and postgraduate certificates.",
  },
  {
    name: "Australia",
    slug: "australia",
    image: "/images/destinations/australia.png",
    flag: "/images/destinations/australia-flag.png",
    alt: "Sydney Opera House and Harbour Bridge at dusk, Australia",
    note: "Group of Eight options alongside career-aligned universities.",
    courses: "Health, IT, business, and pathway programmes.",
  },
  {
    name: "Germany",
    slug: "germany",
    image: "/images/destinations/germany.png",
    flag: "/images/destinations/germany-flag.png",
    alt: "Brandenburg Gate in Berlin, Germany",
    note: "Public university routes, APS planning, and low-tuition options.",
    courses: "Engineering, applied sciences, and English-taught master's.",
  },
  {
    name: "Ireland",
    slug: "ireland",
    image: "/images/destinations/ireland.png",
    flag: "/images/destinations/ireland-flag.png",
    alt: "River Liffey in Dublin, Ireland",
    note: "University shortlists with admission-to-visa coordination.",
    courses: "Technology, pharmacy, business, and postgraduate study.",
  },
  {
    name: "Italy",
    slug: "italy",
    image: "/images/destinations/italy.png",
    flag: "/images/destinations/italy-flag.png",
    alt: "The Colosseum in Rome, Italy",
    note: "Public university applications and regional scholarship guidance.",
    courses: "Design, engineering, medicine pathways, and architecture.",
  },
  {
    name: "Singapore",
    slug: "singapore",
    image: "/images/destinations/singapore.png",
    flag: "/images/destinations/singapore-flag.png",
    alt: "Marina Bay skyline at dusk, Singapore",
    note: "Selective admissions with a tight academic profile review.",
    courses: "Business, computing, and specialist undergraduate degrees.",
  },
];

export const photoCredits = [
  "London skyline by Diliff, CC BY-SA 3.0",
  "New York skyline by Dllu, CC BY-SA 4.0",
  "Toronto skyline by Taxiarchos228, Free Art License",
  "Sydney harbour by Benh Lieu Song, CC BY-SA 4.0",
  "Brandenburg Gate by Norbert Nagel, CC BY-SA 3.0",
  "Dublin Liffey by P. Hughes, CC BY 4.0",
  "Colosseum by Diliff, CC BY-SA 2.5",
  "Marina Bay by Benh Lieu Song, CC BY-SA 4.0",
];

export const services = [
  {
    href: "/career-counselling",
    kicker: "NeuroGlyph-MBA",
    title: "Career architect",
    copy: "Dermatoglyphics, psychometric tools, and one-to-one counselling that turn a student's strengths into a written career blueprint.",
    image: "/images/blueprint.jpg",
    alt: "Illustration of a student silhouette with a fingerprint and brain motif",
  },
  {
    href: "/study-abroad",
    kicker: "41+ countries",
    title: "Study abroad",
    copy: "Country and university shortlists, applications, essays, scholarships, education loans, visas, mock interviews, and pre-departure briefings.",
    image: "/images/students.jpg",
    alt: "Students preparing for international study",
  },
  {
    href: "/mbbs-abroad",
    kicker: "Medical pathways",
    title: "MBBS abroad",
    copy: "Guidance toward recognised foreign medical universities, with attention to fee structure, clinical training, and post-arrival support.",
    image: "/images/medical-happy.jpg",
    alt: "Medical students in conversation during counselling",
  },
  {
    href: "/indian-campus",
    kicker: "India and online",
    title: "Indian campus",
    copy: "Admissions support for recognised private and deemed universities, plus online and regular programmes for students who stay closer to home.",
    image: "/images/campus.jpg",
    alt: "Campus learning environment used for Indian university pathways",
  },
];

export const journey = [
  {
    step: "01",
    title: "Discovery",
    copy: "A conversation about stage, subjects, budget, and the life the student actually wants.",
  },
  {
    step: "02",
    title: "Blueprint",
    copy: "Where counselling is the right start, fingerprint analysis and psychometrics sit beside interests and family goals.",
  },
  {
    step: "03",
    title: "Shortlist",
    copy: "Countries, campuses, and courses are matched to profile, fees, and the exams still ahead.",
  },
  {
    step: "04",
    title: "Application",
    copy: "Documents, essays, SOPs, scholarships, and loan paperwork move on a shared checklist.",
  },
  {
    step: "05",
    title: "Departure",
    copy: "Visa guidance, mock interviews, and a pre-departure briefing before the student travels.",
  },
];

export const testimonials = [
  {
    quote:
      "NovvoEduversity transformed my career path with their expert guidance and innovative neuroglyph MBA program.",
    name: "Sagar Mahalle",
    role: "Career counselling",
  },
  {
    quote:
      "The study abroad support was incredible, helping me secure admission to my dream university effortlessly.",
    name: "Karim Virwani",
    role: "Study abroad",
  },
  {
    quote:
      "The first conversation started with how I learn, then moved to subjects and countries. That order made the shortlist easier to trust.",
    name: "Ananya Sharma",
    role: "Career architect",
  },
  {
    quote:
      "IELTS practice was planned around the score my universities asked for, so the sessions felt tied to the application.",
    name: "Rohan Mehta",
    role: "IELTS preparation",
  },
  {
    quote:
      "We compared the United Kingdom and Canada side by side, including fees, intakes, and the documents each route needed.",
    name: "Priya Nair",
    role: "Study abroad",
  },
  {
    quote:
      "Medical guidance started with recognition and the full cost of the course, which helped our family decide before any form was filled.",
    name: "Aditya Rao",
    role: "Medical admissions",
  },
  {
    quote:
      "As a parent, I could join the first call. The team explained the budget, the timeline, and what could not be promised.",
    name: "Meera Kapoor",
    role: "Parent conversation",
  },
  {
    quote:
      "India admission support helped us compare a campus programme with an online option before choosing the one that fitted the year.",
    name: "Kabir Singh",
    role: "India admissions",
  },
  {
    quote:
      "Loan, ticket, and first-stay questions were answered in the same plan as the university shortlist, which saved us a second search.",
    name: "Neha Gupta",
    role: "Travel support",
  },
];

export const faqs = [
  {
    q: "Who is counselling for?",
    a: "Students after Class 10 and Class 12, graduates choosing a master's path, and families comparing India, online study, and overseas options. Professionals considering a career change can also book a session.",
  },
  {
    q: "What happens in a NeuroGlyph-MBA session?",
    a: "The career architect work uses dermatoglyphics and psychometric tools to describe learning style, strengths, and possible directions. A counsellor then turns that reading into a practical plan. Sessions are offered offline and in person from Panipat.",
  },
  {
    q: "Do you only place students overseas?",
    a: "No. Alongside study abroad across 41+ countries, the team supports MBBS abroad, Indian campus admissions, online degrees, IELTS preparation, and an online test series.",
  },
  {
    q: "Can parents join the first conversation?",
    a: "Yes. The first call is meant to be shared. Bring mark sheets if you have them, plus a rough budget and the countries or courses already under discussion.",
  },
  {
    q: "How do I book?",
    a: "Use the enquiry form, call +91 99964 75223, or message the same number on WhatsApp. The Panipat office is open Monday to Saturday, 10:00 am to 6:00 pm.",
  },
];

export const skills = [
  "Canva",
  "AI video",
  "Meta Ads",
  "Website",
  "LinkedIn",
  "Book writing",
  "Claude",
];

export const audiences = [
  {
    title: "After Class 10",
    copy: "Stream choice is easier when subjects, temperament, and the exams ahead are discussed together, before a branch is locked in.",
  },
  {
    title: "After Class 12",
    copy: "Families comparing India, overseas study, and medical pathways can sort profile, budget, and intake timing in one conversation.",
  },
  {
    title: "Graduates",
    copy: "A master's shortlist works better when the course is matched to direction, scholarships, and the country rules that apply that year.",
  },
  {
    title: "Career change",
    copy: "Professionals weighing a new field can use a counselling session to test fit before committing time and fees.",
  },
];

export const firstVisit = [
  {
    title: "What to bring",
    copy: "Recent mark sheets, a rough budget, and any countries, courses, or colleges already under discussion. Parents are welcome.",
  },
  {
    title: "What is discussed",
    copy: "Stage, subjects, preferred study place, exam status, and the life the student wants after the degree.",
  },
  {
    title: "What you leave with",
    copy: "A clearer next step: counselling, a shortlist review, test preparation, or a document checklist for the chosen path.",
  },
];

export const documents = [
  "Academic transcripts and mark sheets",
  "Passport copies, when overseas study is likely",
  "English-test scores, if already taken",
  "A statement of purpose or essay draft",
  "Letters of recommendation, where the university asks",
  "Financial papers needed for scholarships or an education loan",
];

export const afterOffer = [
  {
    title: "Offer review",
    copy: "Compare the admitted programme, fees, and conditions before the family accepts.",
  },
  {
    title: "Visa file",
    copy: "Guidance on the documents and interview practice the destination asks for.",
  },
  {
    title: "Before travel",
    copy: "A pre-departure briefing covering arrival, study expectations, and the first weeks away.",
  },
  {
    title: "Stay reachable",
    copy: "The Panipat desk remains available by phone and WhatsApp while plans are still moving.",
  },
];

export const examSupport = [
  {
    title: "IELTS preparation",
    copy: "Training aimed at the score the chosen universities actually ask for, rather than a generic target.",
  },
  {
    title: "Online test series",
    copy: "Timed papers, study materials, and guidance while a student builds consistency for a competitive exam.",
  },
  {
    title: "When the plan changes",
    copy: "Results can reopen the country or course discussion. A counsellor can help read the score against the original shortlist.",
  },
];
