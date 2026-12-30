export type Destination = {
  slug: "india" | "malaysia";
  name: string;
  country: "India" | "Malaysia";
  code: string;
  currency: "INR" | "MYR";
  currencySymbol: string;
  tagline: string;
  intro: string;
  highlights: string[];
  popularSubjects: string[];
  livingEstimate: string;
  mainIntakes: string;
  visaRoute: string;
  costNote: string;
  image: string;
  imageAlt: string;
  planningNote: string;
};

export type EventItem = {
  slug: string;
  title: string;
  format: "Online" | "In person";
  location: string;
  dateISO: string;
  dateLabel: string;
  timeLabel: string;
  seatsNote: string;
  summary: string;
  agenda: string[];
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  steps: string[];
};

export type CaseWalkthrough = {
  id: string;
  pathway: string;
  destination: "India" | "Malaysia";
  background: string;
  challenge: string;
  approach: string;
  keyTakeaway: string;
};

export const SITE_CONFIG = {
  brand: "Overseas Mentor",
  fullName: "Overseas Mentor",
  tagline: "International Education Advisory — India & Malaysia",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://overseas-mentor.vercel.app",
  email: "advisors@overseasmentor.com",
  phone: "+880 1700-000000",
  whatsappDigits: "8801700000000",
  office: "House 14, Road 11, Banani, Dhaka 1213, Bangladesh",
  hours: "Saturday – Thursday, 10:00 AM – 6:30 PM (BST)",
  exchangeRatesToBDT: {
    INR: 1.43,
    MYR: 27.6,
    asOf: "December 2026 (indicative reference rates — verify live bank TT rate before remittance)",
  },
};

export const destinations: Destination[] = [
  {
    slug: "india",
    name: "Study in India",
    country: "India",
    code: "IN",
    currency: "INR",
    currencySymbol: "₹",
    tagline: "50 verified public & private institutions across 19 Indian cities.",
    intro:
      "Proximity to Bangladesh, English-medium degrees across IITs, NITs, Central Universities, and NAAC A++ private campuses, plus ICCR and SAARC scholarship routes.",
    highlights: [
      "Direct 1–3 hour flights from Dhaka to Kolkata, Delhi, Chennai, Bengaluru, and Mumbai",
      "Direct Year 1 entry for Bangladeshi HSC and A-Level students across engineering, business, sciences, and law",
      "Dedicated ICCR Suborno Jayanti, Study in India (SII), DASA SAARC, and university merit tuition waivers",
    ],
    popularSubjects: [
      "Computer Science",
      "Engineering",
      "Business",
      "Health Sciences",
      "Design",
      "Law",
      "Economics",
    ],
    livingEstimate: "INR 12,000 – 25,000 / month (~BDT 17,000 – 36,000)",
    mainIntakes: "July / August (primary academic intake)",
    visaRoute: "Indian Student Visa (S-Visa) via IVAC Bangladesh + e-FRRO after arrival",
    costNote:
      "Indicative annual figures based on published international/SAARC fee bands. Confirm exact fee schedules on each university's official portal.",
    image: "/images/destinations/india.jpg",
    imageAlt: "Historic sandstone architecture in India",
    planningNote:
      "Start shortlisting between November and March to align with ICCR, DASA, SII, and major private university scholarship deadlines for the July/August intake.",
  },
  {
    slug: "malaysia",
    name: "Study in Malaysia",
    country: "Malaysia",
    code: "MY",
    currency: "MYR",
    currencySymbol: "RM",
    tagline: "50 verified public, private & UK/Australian branch campuses.",
    intro:
      "Earn globally recognized public research degrees or UK/Australian branch-campus qualifications in Kuala Lumpur, Selangor, Penang, and Johor with multiple intakes every year.",
    highlights: [
      "UK & Australian branch campuses (Monash, Nottingham, Heriot-Watt, Southampton, Curtin, Swinburne) at a fraction of home-campus cost",
      "Flexible 2–4 intakes per year (Feb, May, Sept/Oct) so HSC and O/A-Level students avoid unnecessary gap years",
      "Structured EMGS Student Pass pipeline, halal-friendly multicultural cities, and MOHE MIS/MTCP postgraduate scholarships",
    ],
    popularSubjects: [
      "Computer Science",
      "Engineering",
      "Business",
      "Data Science",
      "Hospitality",
      "Health Sciences",
      "Psychology",
    ],
    livingEstimate: "MYR 1,300 – 2,400 / month (~BDT 36,000 – 66,000)",
    mainIntakes: "February, May, September / October (flexible private intakes)",
    visaRoute: "EMGS Visa Approval Letter (eVAL) + Single Entry Visa (SEV)",
    costNote:
      "Indicative tuition bands across MQA-accredited public, private, and international branch campuses. Confirm current fees on the official university website.",
    image: "/images/destinations/malaysia.jpg",
    imageAlt: "Kuala Lumpur modern skyline in Malaysia",
    planningNote:
      "Submit EMGS documentation at least 12 weeks prior to your intended semester to allow comfortable time for eVAL approval and Single Entry Visa issuance.",
  },
];

export const events: EventItem[] = [
  {
    slug: "india-malaysia-2027-intake-briefing",
    title: "2027 Intake Briefing: Comparing India & Malaysia from Bangladesh",
    format: "Online",
    location: "Live Zoom Webinar (Dhaka BST)",
    dateISO: "2027-01-23T19:00:00+06:00",
    dateLabel: "Saturday, 23 January 2027",
    timeLabel: "7:00 PM – 8:30 PM BST",
    seatsNote: "Open registration · Free for students & parents",
    summary:
      "A practical side-by-side comparison of total 3-to-4-year BDT budgets, HSC/A-Level entry rules, and scholarship deadlines across India and Malaysia.",
    agenda: [
      "Comparing public, private, and UK/Australian branch campuses in both countries",
      "Real total-cost breakdown in BDT (tuition, housing, flights, and bank student files)",
      "Live Q&A with senior Bangladesh admissions advisors",
    ],
  },
  {
    slug: "malaysia-emgs-and-branch-campus-clinic",
    title: "Malaysia Application & EMGS Student Pass Workshop",
    format: "Online",
    location: "Live Zoom Clinic (Dhaka BST)",
    dateISO: "2027-02-06T18:30:00+06:00",
    dateLabel: "Saturday, 6 February 2027",
    timeLabel: "6:30 PM – 8:00 PM BST",
    seatsNote: "Limited interactive Q&A slots",
    summary:
      "Detailed walkthrough of applying to UM, UTM, Taylor's, Sunway, APU, and Monash Malaysia, plus avoiding common EMGS eVAL delays.",
    agenda: [
      "HSC vs. O/A-Level pathways: Foundation vs. direct Year 1 entry",
      "EMGS document checklist, passport validity rules, and medical screening",
      "Navigating MIS, MTCP, and automatic university merit bursaries",
    ],
  },
  {
    slug: "dhaka-banani-shortlist-and-scholarship-day",
    title: "Dhaka In-Person Profile Review & Scholarship Clinic",
    format: "In person",
    location: "Banani Advisory Lounge, Dhaka",
    dateISO: "2027-02-20T11:00:00+06:00",
    dateLabel: "Saturday, 20 February 2027",
    timeLabel: "11:00 AM – 4:00 PM BST",
    seatsNote: "1-on-1 30-minute advisor slots by booking",
    summary:
      "Bring your SSC/HSC, O/A-Level, or Bachelor's transcripts for a focused 1-on-1 shortlist review targeting July/August (India) and May/September (Malaysia) intakes.",
    agenda: [
      "Transcript & eligibility audit across 100 verified institutions",
      "ICCR Suborno Jayanti, SII, and Malaysian university scholarship screening",
      "Personalized timeline and document attestation checklist",
    ],
  },
];

export const services: Service[] = [
  {
    slug: "study-planning",
    title: "Profile Evaluation & Study Planning",
    tagline: "Match your academic background and family budget to realistic pathways.",
    summary:
      "Structured 1-on-1 academic profiling for Bangladeshi HSC, A-Level, and undergraduate applicants weighing India versus Malaysia.",
    deliverables: [
      "Academic eligibility mapping against verified Indian & Malaysian entry rules",
      "Total degree budget comparison in BDT, INR, and MYR",
      "Custom intake timeline covering IELTS, applications, and visa windows",
    ],
    steps: [
      "Review academic transcripts, subject strengths, and long-term career goals",
      "Assess realistic budget ceiling including tuition, accommodation, and travel",
      "Deliver a clear 6-month action roadmap with official university links",
    ],
  },
  {
    slug: "course-shortlisting",
    title: "Course & University Shortlisting",
    tagline: "Curated shortlists backed by official accreditation and curriculum checks.",
    summary:
      "Side-by-side comparison of 4–6 vetted universities and degrees matching your academic profile, preferred city, and recognition requirements.",
    deliverables: [
      "Accreditation verification (UGC/NAAC/AICTE in India; MQA/BEM in Malaysia)",
      "Direct curriculum, intake, and tuition comparison table",
      "Clear differentiation between reach, target, and safe admission choices",
    ],
    steps: [
      "Filter 100 verified universities down to 4–6 tailored target options",
      "Check subject prerequisites, English score requirements, and credit transfers",
      "Finalize your priority application order with transparent fee details",
    ],
  },
  {
    slug: "application-support",
    title: "Application & Portal Guidance",
    tagline: "Clean, error-free submissions directly to official university portals.",
    summary:
      "Step-by-step support preparing statements of purpose, academic CVs, referee packs, and portal submissions without missed deadlines.",
    deliverables: [
      "Portal submission audit and document formatting review",
      "Statement of Purpose (SOP) structure feedback (student-authored)",
      "Application status tracking through conditional and unconditional offers",
    ],
    steps: [
      "Assemble verified digital document pack matching each university's checklist",
      "Review application forms, personal statements, and supplemental essays",
      "Track offer letters, scholarship confirmations, and acceptance deadlines",
    ],
  },
  {
    slug: "scholarship-guidance",
    title: "Scholarship & Funding Strategy",
    tagline: "Identify government schemes and institutional waivers you genuinely qualify for.",
    summary:
      "Targeted planning for ICCR Suborno Jayanti, Study in India fee waivers, Malaysia MIS/MTCP, and automatic private university merit grants.",
    deliverables: [
      "Eligibility screening across government and institutional funding schemes",
      "Deadline calendar and renewal-CGPA comparison",
      "Review of scholarship essays and supporting academic documentation",
    ],
    steps: [
      "Match GPA/CGPA and degree level against verified scholarship criteria",
      "Prepare required transcripts, recommendation letters, and research proposals",
      "Verify net payable tuition after waiver before committing to an offer",
    ],
  },
  {
    slug: "visa-and-emgs-guidance",
    title: "Visa, EMGS & Student File Preparation",
    tagline: "Organized immigration and remittance preparation from Bangladesh.",
    summary:
      "Practical checklists for Indian Student Visas (IVAC), Malaysian EMGS eVAL & SEV filings, and opening a Bangladeshi bank Student File.",
    deliverables: [
      "Country-specific visa document audit (IVAC India / EMGS Malaysia)",
      "Sponsor bank solvency and Student File checklist for Bangladeshi AD banks",
      "Pre-submission verification for name/date consistency across all records",
    ],
    steps: [
      "Audit offer letter, fee receipts, passport validity, and financial statements",
      "Guide EMGS submission / IVAC appointment preparation per official rules",
      "Confirm post-arrival compliance (e-FRRO in India or EMGS medical in Malaysia)",
    ],
  },
  {
    slug: "pre-departure-support",
    title: "Pre-Departure & Arrival Readiness",
    tagline: "Confident transition from Dhaka to your new campus city.",
    summary:
      "Practical accommodation guidance, airport pickup coordination, packing checklists, and first-week orientation tips for students and parents.",
    deliverables: [
      "On-campus hostel vs. private residence comparison by campus city",
      "Complete hand-carry immigration folder checklist",
      "First-week checklist covering local SIM, banking, and campus registration",
    ],
    steps: [
      "Confirm campus housing or vetted student residence before flight booking",
      "Complete pre-departure briefing covering arrival procedures and safety",
      "Share emergency contacts and post-arrival registration timeline",
    ],
  },
];

export const studentJourney = [
  {
    slug: "explore",
    number: "01",
    title: "Explore",
    summary: "Clarify your academic goals, budget ceiling in BDT, and whether India or Malaysia fits better.",
    actions: [
      "Compare India & Malaysia destination guides side-by-side",
      "Estimate annual living & tuition costs with the Budget Calculator",
      "Check HSC / A-Level / Bachelor's equivalency rules",
    ],
    relatedResources: ["budget-planning-bdt-india-vs-malaysia", "hsc-alevel-equivalency-entry-requirements"],
    relatedServices: ["study-planning"],
    primaryTool: { label: "Compare Destinations", href: "/destinations" },
  },
  {
    slug: "compare",
    number: "02",
    title: "Compare",
    summary: "Filter 100 verified institutions and 60 courses using consistent accreditation, intake, and tuition criteria.",
    actions: [
      "Filter courses by subject, level, intake, and BDT/local tuition",
      "Check official university websites and national accreditations",
      "Review scholarship eligibility before locking your budget",
    ],
    relatedResources: ["how-to-compare-courses-and-universities", "ielts-and-moi-requirements-guide"],
    relatedServices: ["course-shortlisting", "scholarship-guidance"],
    primaryTool: { label: "Open Course Finder", href: "/courses" },
  },
  {
    slug: "shortlist",
    number: "03",
    title: "Shortlist",
    summary: "Save 4–6 strong courses and universities into your comparison table and review them with your family.",
    actions: [
      "Bookmark target courses and institutions across India & Malaysia",
      "Print or export your side-by-side shortlist table",
      "Book a free profile evaluation to stress-test admission odds",
    ],
    relatedResources: ["scholarship-application-strategy", "intake-calendar-bangladesh-students"],
    relatedServices: ["course-shortlisting"],
    primaryTool: { label: "Open Saved & Compare", href: "/saved" },
  },
  {
    slug: "apply",
    number: "04",
    title: "Apply",
    summary: "Prepare verified academic transcripts, English scores, and statements well ahead of portal deadlines.",
    actions: [
      "Complete Board / MoFA attestations where required",
      "Submit clean applications to official university or ICCR/SII portals",
      "Apply concurrently for eligible SAARC or university merit scholarships",
    ],
    relatedResources: ["bangladesh-document-attestation-checklist", "intake-calendar-bangladesh-students"],
    relatedServices: ["application-support", "scholarship-guidance"],
    primaryTool: { label: "Browse 100 Universities", href: "/universities" },
  },
  {
    slug: "visa-and-offer",
    number: "05",
    title: "Offer & Visa",
    summary: "Verify offer conditions, open a bank Student File in Bangladesh, and initiate IVAC or EMGS visa processing.",
    actions: [
      "Confirm net tuition and scholarship clauses in your official Offer Letter",
      "Open a Student File at an authorized Bangladeshi commercial bank",
      "Submit Indian S-Visa (IVAC) or Malaysian EMGS eVAL + SEV",
    ],
    relatedResources: ["bangladesh-to-india-student-visa-ivac", "malaysia-emgs-student-pass-guide"],
    relatedServices: ["visa-and-emgs-guidance"],
    primaryTool: { label: "Explore Scholarships", href: "/scholarships" },
  },
  {
    slug: "prepare",
    number: "06",
    title: "Depart & Arrive",
    summary: "Finalize student housing, organize your hand-carry immigration folder, and complete arrival registrations.",
    actions: [
      "Confirm university hostel or vetted accommodation near campus",
      "Assemble original certificates, visa papers, and fee receipts in hand luggage",
      "Complete e-FRRO (India) or EMGS medical screening (Malaysia) within week one",
    ],
    relatedResources: ["pre-departure-and-first-week-guide", "budget-planning-bdt-india-vs-malaysia"],
    relatedServices: ["pre-departure-support"],
    primaryTool: { label: "Book Pre-Departure Call", href: "/book-consultation" },
  },
] as const;

export const caseWalkthroughs: CaseWalkthrough[] = [
  {
    id: "hsc-science-cs-malaysia",
    pathway: "HSC Science → B.Sc Computer Science (Malaysia)",
    destination: "Malaysia",
    background: "HSC Science graduate from Dhaka (GPA 4.75/5.0, IELTS 6.0) targeting software engineering within an annual tuition ceiling of BDT 8–9 Lakh.",
    challenge: "Unsure whether to choose a Malaysian public research university (UTM/UM) or a private tech campus (APU/MMU) with faster intake timing.",
    approach: "Compared October public-university cycles against May private intakes, checked MQA accreditation, and verified total 3-year vs. 4-year living costs.",
    keyTakeaway: "Factoring in living costs plus an extra academic year makes side-by-side total-degree budgeting essential before selecting a campus.",
  },
  {
    id: "hsc-business-india-saarc",
    pathway: "HSC Business Studies → BBA (Hons) in Bengaluru / Pune",
    destination: "India",
    background: "HSC Business Studies student from Chattogram seeking an English-medium Honours BBA with strong corporate placement culture close to home.",
    challenge: "Navigating differing international fee structures, SAARC concessions, and interview timelines across Christ University, Symbiosis, and KIIT.",
    approach: "Mapped interview calendars from January onward, compared SAARC tuition bands, and built a complete 4-year BDT budget including flights from Dhaka.",
    keyTakeaway: "Starting by February secures priority interview rounds and institutional SAARC fee concessions well ahead of July classes.",
  },
  {
    id: "alevel-branch-campus-my",
    pathway: "A-Levels → UK / Australian Branch Campus in Malaysia",
    destination: "Malaysia",
    background: "Dhaka English-medium A-Level student (AAB) aiming for an Australian or UK Russell Group degree without full London or Melbourne living costs.",
    challenge: "Balancing tuition, global degree recognition, and option to transfer abroad in Year 3.",
    approach: "Evaluated Monash University Malaysia, University of Nottingham Malaysia, and Heriot-Watt Putrajaya alongside automatic High Achiever merit awards.",
    keyTakeaway: "Branch campuses in Malaysia award the identical home-country degree at 50–60% lower combined tuition and living cost.",
  },
  {
    id: "bsc-postgrad-iccr-mis",
    pathway: "B.Sc Graduate → Funded Master's via ICCR or MIS",
    destination: "India",
    background: "Final-year Bangladeshi engineering/science graduate (CGPA 3.55/4.0) targeting a fully funded or low-tuition Master's program.",
    challenge: "Both ICCR Suborno Jayanti (India) and Malaysia International Scholarship (MIS) have strict spring submission windows.",
    approach: "Prepared transcripts, referee letters, IELTS 6.5, and tailored research statements by January to apply across both government portals in parallel.",
    keyTakeaway: "Parallel preparation across ICCR and Malaysian public universities maximizes funding odds without losing an intake year.",
  },
];

export const siteNavigation = [
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "Compare India & Malaysia", desc: "Side-by-side overview", href: "/destinations" },
      { label: "Study in India", desc: "50 verified universities", href: "/destinations/india" },
      { label: "Study in Malaysia", desc: "50 verified universities", href: "/destinations/malaysia" },
    ],
  },
  {
    label: "Discover",
    href: "/courses",
    children: [
      { label: "Course Finder", desc: "60 degree & foundation tracks", href: "/courses" },
      { label: "University Directory", desc: "100 verified institutions", href: "/universities" },
      { label: "Scholarships", desc: "14 government & merit awards", href: "/scholarships" },
      { label: "Cost Calculator", desc: "Estimate budget in BDT", href: "/tools/budget-calculator" },
    ],
  },
  {
    label: "Journey",
    href: "/student-journey",
    children: [
      { label: "All 6 Application Stages", desc: "End-to-end roadmap", href: "/student-journey" },
      ...studentJourney.map((step) => ({
        label: `${step.number} · ${step.title}`,
        desc: step.summary.slice(0, 48) + "…",
        href: `/student-journey/${step.slug}`,
      })),
    ],
  },
  {
    label: "Guidance",
    href: "/services",
    children: [
      { label: "Advisory Services", desc: "How our counselors help", href: "/services" },
      { label: "Guides & Checklists", desc: "IVAC, EMGS, BDT & IELTS", href: "/resources" },
      { label: "Info Sessions & Clinics", desc: "Upcoming 2027 briefings", href: "/events" },
      { label: "Pathway Case Studies", desc: "Real Bangladesh scenarios", href: "/stories" },
    ],
  },
  { label: "About", href: "/about", children: [] },
];

export function toIndicativeBDT(amount: number, currency: "INR" | "MYR"): number {
  const rate = SITE_CONFIG.exchangeRatesToBDT[currency];
  return Math.round((amount * rate) / 1000) * 1000;
}

export function formatMoney(amount: number, currency: "INR" | "MYR" | "BDT"): string {
  if (currency === "BDT") {
    return `৳${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(amount)}`;
  }
  if (currency === "INR") {
    return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount)}`;
  }
  return `RM ${new Intl.NumberFormat("en-MY", { maximumFractionDigits: 0 }).format(amount)}`;
}
