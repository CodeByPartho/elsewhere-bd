export type GuideSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type Resource = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  updatedAt: string;
  summary: string;
  sections: GuideSection[];
  officialLinks?: { label: string; url: string }[];
};

export const resources: Resource[] = [
  {
    slug: "bangladesh-to-india-student-visa-ivac",
    title: "Indian Student Visa Guide for Bangladeshi Applicants (IVAC)",
    category: "Visa & Immigration",
    readTime: "6 min",
    updatedAt: "December 2026",
    summary:
      "Step-by-step overview of applying for an Indian Student Visa (S-Visa) from Bangladesh via Indian Visa Online and IVAC centers, plus FRRO registration after arrival.",
    sections: [
      {
        heading: "1. Secure a Confirmed Offer from a Recognized Institution",
        body: "You can only apply for an Indian Student Visa after receiving a formal bonafide admission letter from a UGC/AICTE-recognized Indian university or institute. Provisional admission letters may be granted a short-term visa in limited cases, so a firm offer letter with fee receipt is strongly preferred.",
      },
      {
        heading: "2. Core Documents to Prepare in Bangladesh",
        body: "Keep original documents plus clean photocopies ready before booking your IVAC slot:",
        bullets: [
          "Valid Bangladeshi passport (minimum 6 months validity and at least 2 blank pages)",
          "Completed online visa application form from indianvisaonline.gov.in with 2x2 inch photo",
          "Original university Admission Letter & Tuition Fee Payment Receipt",
          "Verified HSC/SSC/Bachelor's mark sheets and certificates",
          "Bank solvency certificate and 6 months of sponsor bank statements showing sufficient funds",
          "National ID (NID) / Birth Certificate and utility bill for proof of local residence",
        ],
      },
      {
        heading: "3. FRRO Registration Within 14 Days of Arrival",
        body: "All Bangladeshi students arriving in India on a Student Visa valid for more than 180 days must register online with the Foreigners Regional Registration Office (e-FRRO) within 14 days of arrival. Your university's International Student Office usually assists with your Form-C and bonafide letter.",
      },
    ],
    officialLinks: [
      { label: "Indian Visa Online (Government of India)", url: "https://indianvisaonline.gov.in/" },
      { label: "IVAC Bangladesh Official Portal", url: "https://www.ivacbd.com/" },
      { label: "Study in India Portal", url: "https://www.studyinindia.gov.in/" },
    ],
  },
  {
    slug: "malaysia-emgs-student-pass-guide",
    title: "Malaysia EMGS Visa Approval Letter (VAL) & Student Pass Guide",
    category: "Visa & Immigration",
    readTime: "7 min",
    updatedAt: "December 2026",
    summary:
      "How the Education Malaysia Global Services (EMGS) pipeline works for Bangladeshi students—from Offer Letter to eVAL, Single Entry Visa (SEV), and passport endorsement.",
    sections: [
      {
        heading: "1. Offer Letter to EMGS Submission",
        body: "Once you accept an offer from a Malaysian public or MQA-accredited private university, the institution (or you, depending on the university) submits your Student Pass application via EMGS. Typical processing takes 4 to 8 weeks, so apply at least 3 months before your intake.",
      },
      {
        heading: "2. Standard EMGS Document Pack",
        body: "Ensure all scans are crisp, color PDFs matching EMGS resolution guidelines:",
        bullets: [
          "Passport data page and all pages with visas/stamps (minimum 18 months validity recommended)",
          "White-background passport photograph meeting strict EMGS dimensions",
          "Academic transcripts & certificates (SSC, HSC / O-Level, A-Level, or Bachelor's)",
          "Pre-arrival health declaration form and required EMGS processing/insurance payment",
          "English test certificate (IELTS / TOEFL / PTE) where required by the program",
        ],
      },
      {
        heading: "3. eVAL, Single Entry Visa (SEV), and Post-Arrival Screening",
        body: "When EMGS progress reaches 70%+, your electronic Visa Approval Letter (eVAL) is issued. Bangladeshi citizens must obtain a Single Entry Visa (SEV / eVisa) before flying to Malaysia. Within 7 days of landing, complete the EMGS panel medical screening in Malaysia so your university can endorse your Student Pass sticker and i-Kad.",
      },
    ],
    officialLinks: [
      { label: "Education Malaysia Global Services (EMGS)", url: "https://educationmalaysia.gov.my/" },
    ],
  },
  {
    slug: "budget-planning-bdt-india-vs-malaysia",
    title: "Realistic Study Budget in BDT: India vs. Malaysia",
    category: "Budget & Costs",
    readTime: "6 min",
    updatedAt: "December 2026",
    summary:
      "Separating tuition, campus housing, food, flights from Dhaka, visa fees, and emergency reserves so families can compare total annual costs in Bangladeshi Taka (BDT).",
    sections: [
      {
        heading: "1. Annual Tuition Ranges (Indicative)",
        body: "Tuition varies sharply between public universities, private universities, and international branch campuses. Always confirm exact annual fees in the university's local currency (INR or MYR) and verify current Bangladesh Bank / bank TT selling exchange rates before remitting via a student file.",
        bullets: [
          "India Public Universities (DU/JU/Central/NIT SAARC): approx. INR 1.0L – 3.5L / year (~BDT 1.4L – 5.0L)",
          "India Private Universities (VIT/KIIT/SRM/Christ/Sharda): approx. INR 2.2L – 6.5L / year (~BDT 3.1L – 9.3L)",
          "Malaysia Public Research Universities (UM/UTM/UPM/USM): approx. MYR 12,000 – 26,000 / year (~BDT 3.3L – 7.2L)",
          "Malaysia Private Universities (APU/UCSI/Taylor's/Sunway): approx. MYR 20,000 – 45,000 / year (~BDT 5.5L – 12.4L)",
          "Malaysia UK/Australian Branch Campuses (Monash/Nottingham/Heriot-Watt): approx. MYR 36,000 – 58,000 / year (~BDT 9.9L – 16.0L)",
        ],
      },
      {
        heading: "2. Living Costs & One-Time Setup Expenses",
        body: "Budget separately for recurring monthly expenses (hostel/rent, food, local transit, SIM/internet) and one-time arrival outlays (visa fees, EMGS insurance, airfare from Dhaka, refundable hostel deposits, and first-month setup). In India, student living typically ranges from INR 12,000–25,000/month; in Malaysia, MYR 1,300–2,400/month depending on city and room type.",
      },
      {
        heading: "3. Opening a Student File at a Bangladeshi Bank",
        body: "To transfer tuition legally from Bangladesh in foreign currency, open a Student File with an authorized dealer (AD) commercial bank branch in Bangladesh using your official Offer Letter, fee invoice, passport, and sponsor's income/tax documents.",
      },
    ],
  },
  {
    slug: "hsc-alevel-equivalency-entry-requirements",
    title: "HSC, A-Level & Bachelor's Equivalency for India and Malaysia",
    category: "Admissions",
    readTime: "5 min",
    updatedAt: "December 2026",
    summary:
      "How Bangladeshi National Curriculum (SSC/HSC) and English Medium (O/A-Level) grades translate into Foundation, Year 1 Undergraduate, and Master's admission criteria.",
    sections: [
      {
        heading: "1. Applying with Bangladeshi HSC",
        body: "Most Indian universities accept 12-year Bangladeshi HSC directly into Year 1 of Bachelor's degrees (subject to minimum GPA and required subjects like Physics/Chemistry/Math for B.Tech or Biology for MBBS/Pharmacy). In Malaysia, public research universities (UM, UTM, UPM) and many private universities accept strong HSC GPAs directly into Year 1, while UK/Australian branch campuses (Monash, Nottingham, Reading) often require A-Levels, IB, or a 1-year Foundation program.",
      },
      {
        heading: "2. Applying with O-Levels and A-Levels",
        body: "Students completing O-Levels (5+ credits) can enter a 1-year Foundation program in Malaysia immediately without waiting for A-Levels. Students completing 2–3 full A-Levels can apply directly to Year 1 across both India and Malaysia, including UK and Australian branch campuses.",
      },
      {
        heading: "3. Postgraduate Entry (Master's & MBA)",
        body: "A recognized 4-year Bangladeshi Bachelor's (Honours) degree is standard for direct Master's admission in both India and Malaysia. Typical minimum CGPA ranges from 2.50 to 3.00 out of 4.00 depending on the institution and scholarship track.",
      },
    ],
  },
  {
    slug: "bangladesh-document-attestation-checklist",
    title: "Document Attestation Checklist: Board, Education Ministry & MoFA",
    category: "Applications",
    readTime: "5 min",
    updatedAt: "December 2026",
    summary:
      "Organize transcripts, certificates, birth records, and official attestations in Bangladesh before university enrollment or embassy submission.",
    sections: [
      {
        heading: "1. Academic Verification Sequence",
        body: "Keep digital color scans of every page before submitting originals for stamps:",
        bullets: [
          "Original SSC & HSC transcripts and main certificates (or O/A-Level statements of results)",
          "Verification from your respective Education Board / University Controller of Examinations (where required)",
          "Attestation by the Ministry of Education (MoE) and Ministry of Foreign Affairs (MoFA), Dhaka when requested by the institution or scholarship body",
        ],
      },
      {
        heading: "2. Consistency Check Across All Documents",
        body: "Verify that your full name, date of birth, and parents' names match identically across your passport, NID, birth certificate, and academic transcripts. Even a single spelling discrepancy can delay EMGS or IVAC visa issuance by weeks.",
      },
    ],
  },
  {
    slug: "ielts-and-moi-requirements-guide",
    title: "IELTS, PTE & Medium of Instruction (MOI) Guide",
    category: "English Proficiency",
    readTime: "4 min",
    updatedAt: "December 2026",
    summary:
      "When you actually need an IELTS score, when an English Medium of Instruction letter works, and target band scores across India and Malaysia.",
    sections: [
      {
        heading: "1. English Requirements in India",
        body: "Most Indian public and private universities do not mandate IELTS if you studied in English or pass their internal English assessment/interview. However, select institutions (such as Symbiosis or certain postgraduate schools) may request IELTS 6.0 or an institutional English test.",
      },
      {
        heading: "2. English Requirements in Malaysia",
        body: "Malaysia enforces clear MQA English benchmarks: Foundation programs typically require IELTS 5.0–5.5; private undergraduate degrees require 5.5–6.0; UK/Australian branch campuses (Monash, Nottingham, Southampton) require 6.0–6.5; medical degrees require 6.5–7.0. Some private universities allow conditional admission with an on-campus Intensive English Program (IEP) before Year 1.",
      },
    ],
  },
  {
    slug: "how-to-compare-courses-and-universities",
    title: "Framework for Comparing Shortlisted Courses & Universities",
    category: "Research",
    readTime: "5 min",
    updatedAt: "December 2026",
    summary:
      "Move beyond rankings alone—evaluate accreditation, curriculum depth, total 3-to-4-year cost, internship pathways, and post-study career alignment.",
    sections: [
      {
        heading: "1. Verify National & Professional Accreditation",
        body: "In India, verify UGC / AICTE / NAAC / NIRF status (and NMC for MBBS, PCI for Pharmacy, COA for Architecture). In Malaysia, confirm MQA (Malaysian Qualifications Agency) accreditation—and Washington Accord / BEM accreditation if pursuing Engineering.",
      },
      {
        heading: "2. Compare Total Degree Cost, Not Just Year 1 Tuition",
        body: "A 3-year Malaysian Honours degree can sometimes cost less overall than a 4-year program elsewhere once you factor in an extra year of rent, meals, and tuition. Always compare total program duration, scholarship renewal conditions, and city living costs.",
      },
    ],
  },
  {
    slug: "scholarship-application-strategy",
    title: "How Bangladeshi Students Win ICCR, MIS & University Scholarships",
    category: "Scholarships",
    readTime: "5 min",
    updatedAt: "December 2026",
    summary:
      "Timing, academic benchmarks, statement of purpose habits, and documentation tips for government and university merit awards.",
    sections: [
      {
        heading: "1. Track Government Cycles 6–9 Months Ahead",
        body: "Fully funded government schemes—such as ICCR Suborno Jayanti (India) and MIS/MTCP (Malaysia)—open once per year for narrow 4-to-8-week windows. Prepare your passport, transcripts, recommendation letters, and IELTS score before the portal opens.",
      },
      {
        heading: "2. Layer University Merit & SAARC Waivers",
        body: "Even if you miss a government scholarship deadline, many private and branch-campus universities automatically grant 15%–50% tuition reductions for strong HSC/A-Level GPAs or SAARC nationality. Always verify whether renewal requires a specific semester CGPA.",
      },
    ],
  },
  {
    slug: "intake-calendar-bangladesh-students",
    title: "Annual Intake Planning Calendar: India vs. Malaysia",
    category: "Planning",
    readTime: "4 min",
    updatedAt: "December 2026",
    summary:
      "Map application deadlines, IELTS testing, EMGS/IVAC visa timelines, and bank student-file setup against major 2027 intakes.",
    sections: [
      {
        heading: "1. India Main Intake (July / August)",
        body: "India runs predominantly on one major academic intake starting in July–August. Applications and ICCR/SII portals typically open between January and May, with student visa processing in June–July.",
      },
      {
        heading: "2. Malaysia Multi-Intake Flexibility (Feb, May, Sept / Oct)",
        body: "Malaysian public universities run main intakes in October (and secondary intakes in March for select programs). Private universities and branch campuses offer 2 to 4 intakes annually (January/February, April/May, July, and September/October), allowing HSC and A-Level students to start without losing a full academic year.",
      },
    ],
  },
  {
    slug: "pre-departure-and-first-week-guide",
    title: "Pre-Departure & First-Week Arrival Checklist from Dhaka",
    category: "Pre-Departure",
    readTime: "5 min",
    updatedAt: "December 2026",
    summary:
      "Everything to organize in your final 30 days before flying from Hazrat Shahjalal International Airport to India or Malaysia.",
    sections: [
      {
        heading: "1. Hand-Carry Travel Document Folder",
        body: "Never put critical immigration papers in checked baggage. Carry originals and 3 photocopies of:",
        bullets: [
          "Passport with valid Student Visa / SEV, plus printed eVAL (for Malaysia)",
          "University Admission Offer Letter & Tuition Fee Payment Receipts",
          "Original academic certificates & transcripts, plus passport photos",
          "Confirmed accommodation address, airport pickup instructions, and emergency phone numbers",
        ],
      },
      {
        heading: "2. First-Week Essentials on Arrival",
        body: "Pick up a local prepaid SIM card at the airport, attend mandatory international student orientation, complete your e-FRRO registration (India) or EMGS medical screening (Malaysia), and open a local student bank account using your university endorsement letter.",
      },
    ],
  },
];
