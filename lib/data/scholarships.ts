export type ScholarshipCategory =
  | "Government"
  | "University Merit"
  | "SAARC & Regional";

export type Scholarship = {
  slug: string;
  name: string;
  provider: string;
  country: "India" | "Malaysia";
  category: ScholarshipCategory;
  levels: string[];
  coverage: string;
  summary: string;
  eligibility: string[];
  typicalWindow: string;
  officialUrl: string;
  lastVerified: string;
};

export const scholarships: Scholarship[] = [
  {
    slug: "iccr-suborno-jayanti-bangladesh",
    name: "ICCR Suborno Jayanti Scholarship (Bangladesh)",
    provider: "Indian Council for Cultural Relations (Government of India)",
    country: "India",
    category: "Government",
    levels: ["Undergraduate", "Postgraduate", "Doctorate"],
    coverage: "Full tuition, monthly living stipend, hostel/HRA, and contingent grant",
    summary:
      "Dedicated Government of India scholarship scheme exclusively for Bangladeshi nationals covering undergraduate, postgraduate, and PhD study at Indian public universities (excluding Medicine/Dentistry).",
    eligibility: [
      "Bangladeshi citizenship with strong HSC / Bachelor's / Master's academic record",
      "English proficiency verified through academic transcripts or High Commission interview",
      "Application submitted via the official ICCR A2A portal within the annual spring cycle",
    ],
    typicalWindow: "February – April (for July/August intake)",
    officialUrl: "https://a2ascholarships.iccr.gov.in/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "iccr-general-scholarship-scheme",
    name: "ICCR General Scholarship Scheme (A2A)",
    provider: "Indian Council for Cultural Relations",
    country: "India",
    category: "Government",
    levels: ["Undergraduate", "Postgraduate", "Doctorate"],
    coverage: "Full tuition waiver, monthly stipend, accommodation allowance, and medical support",
    summary:
      "India's flagship government scholarship portal linking international applicants to Central Universities, IITs, NITs, and major state public institutions.",
    eligibility: [
      "Minimum 60% / equivalent GPA in qualifying public examinations (varies by university)",
      "Applicants select up to 5 preferred public Indian universities on the A2A portal",
      "Age and stream rules per ICCR policy guidelines for the active cycle",
    ],
    typicalWindow: "February – April annually",
    officialUrl: "https://iccr.gov.in/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "study-in-india-partner-fee-waivers",
    name: "Study in India (SII) Partner Institute Fee Waivers",
    provider: "Ministry of Education, Government of India",
    country: "India",
    category: "Government",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "25% to 100% institutional tuition fee waivers (G1–G3 tiers)",
    summary:
      "Centralized Government of India admissions portal through which premier public and NAAC-accredited private universities offer tiered tuition concessions to international applicants.",
    eligibility: [
      "Registration on the official Study in India portal with academic transcripts",
      "Fee-waiver tier (100%, 50%, or 25%) determined by participating institution criteria",
      "Covers tuition component only; hostel and food remain payable by the student",
    ],
    typicalWindow: "January – June annually",
    officialUrl: "https://www.studyinindia.gov.in/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "kiit-international-saarc-scholarship",
    name: "KIIT International & SAARC Tuition Scholarship",
    provider: "Kalinga Institute of Industrial Technology (KIIT)",
    country: "India",
    category: "SAARC & Regional",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "Partial to substantial tuition reductions for SAARC applicants",
    summary:
      "Merit and regional tuition concessions offered by KIIT Bhubaneswar to high-achieving Bangladeshi applicants across B.Tech, BBA, Biotechnology, and Law.",
    eligibility: [
      "Bangladeshi / SAARC nationality applying via KIIT International Relations Office",
      "Strong HSC / A-Level or undergraduate GPA meeting program thresholds",
      "Continuation subject to maintaining required semester CGPA",
    ],
    typicalWindow: "Rolling (January – July for July intake)",
    officialUrl: "https://international.kiit.ac.in/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "srm-ist-saarc-tuition-scholarship",
    name: "SRM IST SAARC International Scholarship",
    provider: "SRM Institute of Science and Technology",
    country: "India",
    category: "SAARC & Regional",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "Up to 35%–40% tuition fee concession for SAARC nationals",
    summary:
      "Dedicated regional tuition concession for students from Bangladesh, Nepal, Bhutan, and Sri Lanka enrolling in eligible engineering, science, and management programs.",
    eligibility: [
      "Valid Bangladeshi passport and qualifying HSC / A-Level / bachelor's grades",
      "Applicable to eligible non-medical programs per SRM International Admissions policy",
      "Confirmed in the official SRM offer letter upon application evaluation",
    ],
    typicalWindow: "November – July annually",
    officialUrl: "https://www.srmist.edu.in/admission-international/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "sharda-university-global-scholarship",
    name: "Sharda University Global & SAARC Scholarship",
    provider: "Sharda University, Greater Noida",
    country: "India",
    category: "SAARC & Regional",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "10% to 50% tuition waiver based on HSC / Bachelor's GPA",
    summary:
      "Merit-tiered scholarships designed for international and Bangladeshi students entering B.Tech, BBA, MBA, Pharmacy, and Allied Health programs.",
    eligibility: [
      "Minimum qualifying HSC GPA (typically 3.5+/5.0 for higher scholarship slabs)",
      "Applicable to first-year tuition; renewal tied to annual CGPA and attendance",
      "Verified directly through Sharda International Admissions portal",
    ],
    typicalWindow: "Rolling (January – August)",
    officialUrl: "https://www.sharda.ac.in/scholarship",
    lastVerified: "2026-12-30",
  },
  {
    slug: "amity-merit-scholarship-scheme",
    name: "Amity University Merit Scholarship Scheme",
    provider: "Amity University Uttar Pradesh",
    country: "India",
    category: "University Merit",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "25%, 50%, or 100% first-year tuition scholarship for top academic achievers",
    summary:
      "Academic excellence awards granted automatically or on assessment to applicants with exceptional A-Level, IB, HSC, or bachelor's scores.",
    eligibility: [
      "High qualifying exam percentages (80%–93%+ equivalent depending on tier)",
      "Continuation in subsequent years requires ranking within top program percentile",
      "Check current international applicability on Amity's official scholarship portal",
    ],
    typicalWindow: "January – July annually",
    officialUrl: "https://www.amity.edu/scholarships/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "mahe-manipal-international-merit",
    name: "MAHE Manipal International Merit Scholarship",
    provider: "Manipal Academy of Higher Education",
    country: "India",
    category: "University Merit",
    levels: ["Undergraduate", "Postgraduate"],
    coverage: "Partial tuition waivers on select engineering, management, and life science tracks",
    summary:
      "Merit-based fee concessions offered by Manipal Academy of Higher Education to high-scoring foreign and NRI-category entrants.",
    eligibility: [
      "Admission offer in an eligible MAHE undergraduate or postgraduate program",
      "Strong high school or bachelor's academic standing",
      "Renewal subject to CGPA benchmarks published annually by MAHE",
    ],
    typicalWindow: "January – June annually",
    officialUrl: "https://www.manipal.edu/mu/admission/indian-students/scholarships.html",
    lastVerified: "2026-12-30",
  },
  {
    slug: "malaysia-international-scholarship-mis",
    name: "Malaysia International Scholarship (MIS)",
    provider: "Ministry of Higher Education (MOHE), Malaysia",
    country: "Malaysia",
    category: "Government",
    levels: ["Postgraduate", "Doctorate"],
    coverage: "Full tuition fees plus monthly living allowance (~MYR 1,500/month)",
    summary:
      "Prestigious Government of Malaysia postgraduate scholarship supporting outstanding international Master's and PhD scholars at Malaysian public and selected private universities.",
    eligibility: [
      "Bangladeshi nationals aged under 40 (Master's) or 45 (PhD) with CGPA 3.0+ / Second Class Upper",
      "Admission offer or application to an approved Malaysian public university or eligible private university",
      "IELTS 6.0+ (or English-medium bachelor's degree) and concise research/study proposal",
    ],
    typicalWindow: "April – June annually",
    officialUrl: "https://biasiswa.mohe.gov.my/INTER/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "mtcp-scholarship-malaysia",
    name: "Malaysian Technical Cooperation Programme (MTCP) Scholarship",
    provider: "Ministry of Foreign Affairs, Malaysia",
    country: "Malaysia",
    category: "Government",
    levels: ["Postgraduate"],
    coverage: "Tuition fees, living allowance (~MYR 3,500/month all-inclusive), and return airfare",
    summary:
      "Fully funded Malaysian Government Master's scholarship open to eligible developing-country citizens, including Bangladesh, in priority fields like AI, engineering, economics, and sustainability.",
    eligibility: [
      "Bangladeshi citizenship, aged 45 or below, holding a strong undergraduate degree (CGPA 3.5+ recommended)",
      "IELTS 6.0+ or TOEFL equivalent and good health clearance",
      "Full-time Master's enrollment at participating Malaysian public universities",
    ],
    typicalWindow: "May – June annually",
    officialUrl: "https://mtcp.kln.gov.my/",
    lastVerified: "2026-12-30",
  },
  {
    slug: "taylors-international-merit-scholarship",
    name: "Taylor's University International Merit Scholarship",
    provider: "Taylor's University, Subang Jaya",
    country: "Malaysia",
    category: "University Merit",
    levels: ["Foundation", "Undergraduate", "Postgraduate"],
    coverage: "Partial tuition waivers (typically MYR 5,000 – 25%+ depending on grades)",
    summary:
      "Merit bursaries and excellence awards for international students with strong A-Level, HSC, IB, or bachelor's records enrolling at Taylor's Lakeside Campus.",
    eligibility: [
      "Full admission offer to an eligible Taylor's foundation, degree, or master's program",
      "Academic transcripts meeting published grade thresholds for the intake",
      "Submitted before the scholarship closing date prior to semester commencement",
    ],
    typicalWindow: "Prior to February, April, and September intakes",
    officialUrl: "https://university.taylors.edu.my/en/study/scholarships-and-financial-aid.html",
    lastVerified: "2026-12-30",
  },
  {
    slug: "monash-malaysia-high-achiever-award",
    name: "Monash University Malaysia High Achiever Award",
    provider: "Monash University Malaysia",
    country: "Malaysia",
    category: "University Merit",
    levels: ["Undergraduate"],
    coverage: "MYR 5,000 per semester tuition fee waiver (continuing on academic standing)",
    summary:
      "Automatic merit tuition reduction for high-scoring incoming undergraduate students across engineering, computer science, business, and sciences at Monash Malaysia.",
    eligibility: [
      "Meeting Monash Malaysia High Achiever entry score benchmarks (A-Levels, IB, MUFY, etc.)",
      "Enrolling full-time in an eligible undergraduate program (excludes MBBS)",
      "Maintaining the required Weighted Average Mark (WAM) each semester",
    ],
    typicalWindow: "Assessed automatically for February, July, and October intakes",
    officialUrl: "https://www.monash.edu.my/study/scholarships",
    lastVerified: "2026-12-30",
  },
  {
    slug: "ucsi-university-trust-scholarship",
    name: "UCSI University Trust Scholarship & Bursary",
    provider: "UCSI University Trust",
    country: "Malaysia",
    category: "University Merit",
    levels: ["Foundation", "Undergraduate", "Postgraduate"],
    coverage: "Partial to full tuition fee waivers based on academic & co-curricular merit",
    summary:
      "Competitive scholarship program supporting high-achieving international students across engineering, architecture, hospitality, business, and computing at UCSI.",
    eligibility: [
      "Confirmed admission offer to UCSI University Kuala Lumpur or Springhill",
      "Strong A-Level / HSC / bachelor's grades plus active leadership or co-curricular record",
      "Shortlisted applicants complete an online scholarship interview",
    ],
    typicalWindow: "Before January, May, and September intakes",
    officialUrl: "https://www.ucsiuniversity.edu.my/scholarships",
    lastVerified: "2026-12-30",
  },
  {
    slug: "sunway-jeffrey-cheah-scholarships",
    name: "Sunway University International Merit & Entrance Scholarships",
    provider: "Sunway University / Jeffrey Cheah Foundation",
    country: "Malaysia",
    category: "University Merit",
    levels: ["Foundation", "Undergraduate", "Postgraduate"],
    coverage: "Tiered tuition fee rebates based on qualifying examination grades",
    summary:
      "Entrance bursaries and merit awards offered by Sunway University to international students pursuing foundation, Lancaster dual-award degrees, and postgraduate studies.",
    eligibility: [
      "Verified A-Level, IB, Foundation, or recognized equivalent scores",
      "Full-time enrollment at Sunway University, Subang Jaya",
      "Confirm current international eligibility criteria directly via Sunway Admissions",
    ],
    typicalWindow: "Prior to January, April, and September intakes",
    officialUrl: "https://sunwayuniversity.edu.my/",
    lastVerified: "2026-12-30",
  },
];
