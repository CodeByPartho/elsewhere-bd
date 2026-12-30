// lib/content.ts
// DEMO CONTENT ONLY — verify and replace before publishing.
// No institution, course, scholarship, cost, or event below is an official listing.

export type Destination = {
  slug: string;
  name: string;
  country: "India" | "Malaysia";
  code: string;
  intro: string;
  highlights: string[];
  popularSubjects: string[];
  costNote: string;
  image: string;
  imageAlt: string;
  planningNote: string;
};

export type University = {
  slug: string;
  name: string;
  country: "India" | "Malaysia";
  city: string;
  type: "Public" | "Private" | "Demo institution";
  subjects: string[];
  levels: string[];
  summary: string;
  officialUrl: null;
  isDemo: true;
};

export type Course = {
  slug: string;
  title: string;
  subject: string;
  level: string;
  universitySlug: string;
  country: "India" | "Malaysia";
  city: string;
  duration: string;
  intake: string[];
  demoTuition: { amount: number; currency: "BDT" | "INR" | "MYR"; period: string };
  overview: string;
  isDemo: true;
};

export type Scholarship = {
  slug: string;
  name: string;
  country: "India" | "Malaysia" | "Both";
  level: string[];
  summary: string;
  demoValue: string;
  eligibilityNote: string;
  deadlineNote: string;
  officialUrl: null;
  isDemo: true;
};

export type Resource = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: string[];
  isDemo: true;
};

export type EventItem = {
  slug: string;
  title: string;
  format: "Online" | "In person";
  location: string;
  dateLabel: string;
  summary: string;
  isDemo: true;
};

export type Event = EventItem;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  steps: string[];
};

export const demoMode = {
  enabled: true,
  label: "Demo content — details are illustrative and must be verified.",
};

export const destinations: Destination[] = [
  {
    slug: "india",
    name: "Study in India",
    country: "India",
    code: "IN",
    intro: "Explore study options, compare pathways, and plan your next steps in India.",
    highlights: [
      "A wide range of subjects",
      "Multiple study levels",
      "Explore cities and campus styles",
    ],
    popularSubjects: ["Business", "Engineering", "Computer Science", "Health Sciences", "Design"],
    costNote: "Demo estimates only. Confirm tuition and living costs with each institution.",
    image: "/images/destinations/india.jpg",
    imageAlt: "Historic architecture in India",
    planningNote:
      "Compare confirmed courses across Indian cities, check official institutional entry criteria, and map your application calendar early.",
  },
  {
    slug: "malaysia",
    name: "Study in Malaysia",
    country: "Malaysia",
    code: "MY",
    intro: "Discover study options and student-life resources for planning a move to Malaysia.",
    highlights: [
      "Explore different campus settings",
      "Compare subject pathways",
      "Plan for study and arrival",
    ],
    popularSubjects: ["Business", "Computer Science", "Engineering", "Hospitality", "Media"],
    costNote: "Demo estimates only. Confirm tuition and living costs with each institution.",
    image: "/images/destinations/malaysia.jpg",
    imageAlt: "Kuala Lumpur city skyline in Malaysia",
    planningNote:
      "Review campus environments across Kuala Lumpur, Penang, Selangor, and Johor, and verify intakes and student pass steps through official sources.",
  },
];

export const universities: University[] = [
  {
    slug: "demo-institute-delhi",
    name: "Demo Institute of Delhi",
    country: "India",
    city: "Delhi",
    type: "Demo institution",
    subjects: ["Business", "Computer Science", "Engineering"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative profile for testing university search and profile-page layouts.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-college-mumbai",
    name: "Demo College of Mumbai",
    country: "India",
    city: "Mumbai",
    type: "Demo institution",
    subjects: ["Design", "Media", "Business"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative profile with sample subject tags and city information.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-university-bengaluru",
    name: "Demo University of Bengaluru",
    country: "India",
    city: "Bengaluru",
    type: "Demo institution",
    subjects: ["Engineering", "Computer Science", "Health Sciences"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative profile for trying filters, saved items, and comparison cards.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-university-chennai",
    name: "Demo University of Chennai",
    country: "India",
    city: "Chennai",
    type: "Demo institution",
    subjects: ["Engineering", "Business", "Health Sciences"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative university profile. Replace this entry with verified information.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-university-kuala-lumpur",
    name: "Demo University of Kuala Lumpur",
    country: "Malaysia",
    city: "Kuala Lumpur",
    type: "Demo institution",
    subjects: ["Business", "Computer Science", "Media"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative profile for testing Malaysia destination pages and course discovery.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-campus-penang",
    name: "Demo Campus Penang",
    country: "Malaysia",
    city: "George Town",
    type: "Demo institution",
    subjects: ["Engineering", "Hospitality", "Design"],
    levels: ["Undergraduate", "Foundation"],
    summary: "Illustrative profile with a sample location and subject selection.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-institute-johor",
    name: "Demo Institute of Johor",
    country: "Malaysia",
    city: "Johor Bahru",
    type: "Demo institution",
    subjects: ["Business", "Engineering", "Hospitality"],
    levels: ["Undergraduate", "Postgraduate"],
    summary: "Illustrative institution entry for search and filtering demos.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "demo-college-selangor",
    name: "Demo College of Selangor",
    country: "Malaysia",
    city: "Selangor",
    type: "Demo institution",
    subjects: ["Computer Science", "Business", "Media"],
    levels: ["Foundation", "Undergraduate"],
    summary: "Illustrative profile. No affiliation or admission information is implied.",
    officialUrl: null,
    isDemo: true,
  },
];

export const courses: Course[] = [
  {
    slug: "business-foundations-delhi",
    title: "Business Foundations",
    subject: "Business",
    level: "Foundation",
    universitySlug: "demo-institute-delhi",
    country: "India",
    city: "Delhi",
    duration: "1 year (demo)",
    intake: ["January", "September"],
    demoTuition: { amount: 350000, currency: "INR", period: "per year (demo)" },
    overview: "Sample course card for demonstrating subject, level, intake, and cost filters.",
    isDemo: true,
  },
  {
    slug: "computer-science-delhi",
    title: "Computer Science",
    subject: "Computer Science",
    level: "Undergraduate",
    universitySlug: "demo-institute-delhi",
    country: "India",
    city: "Delhi",
    duration: "3 years (demo)",
    intake: ["January", "September"],
    demoTuition: { amount: 420000, currency: "INR", period: "per year (demo)" },
    overview: "Illustrative course profile. Confirm all program details with an institution.",
    isDemo: true,
  },
  {
    slug: "design-studies-mumbai",
    title: "Design Studies",
    subject: "Design",
    level: "Undergraduate",
    universitySlug: "demo-college-mumbai",
    country: "India",
    city: "Mumbai",
    duration: "3 years (demo)",
    intake: ["August"],
    demoTuition: { amount: 390000, currency: "INR", period: "per year (demo)" },
    overview: "Sample listing for testing course detail pages and comparison interactions.",
    isDemo: true,
  },
  {
    slug: "engineering-bengaluru",
    title: "Engineering Studies",
    subject: "Engineering",
    level: "Undergraduate",
    universitySlug: "demo-university-bengaluru",
    country: "India",
    city: "Bengaluru",
    duration: "4 years (demo)",
    intake: ["January", "August"],
    demoTuition: { amount: 460000, currency: "INR", period: "per year (demo)" },
    overview: "Illustrative listing with sample duration and intake values.",
    isDemo: true,
  },
  {
    slug: "health-sciences-chennai",
    title: "Health Sciences",
    subject: "Health Sciences",
    level: "Undergraduate",
    universitySlug: "demo-university-chennai",
    country: "India",
    city: "Chennai",
    duration: "3 years (demo)",
    intake: ["September"],
    demoTuition: { amount: 410000, currency: "INR", period: "per year (demo)" },
    overview: "Sample content only; it does not describe an actual course or admission route.",
    isDemo: true,
  },
  {
    slug: "business-kuala-lumpur",
    title: "International Business",
    subject: "Business",
    level: "Undergraduate",
    universitySlug: "demo-university-kuala-lumpur",
    country: "Malaysia",
    city: "Kuala Lumpur",
    duration: "3 years (demo)",
    intake: ["February", "September"],
    demoTuition: { amount: 18000, currency: "MYR", period: "per year (demo)" },
    overview: "Sample course listing for testing Malaysia filters and comparison cards.",
    isDemo: true,
  },
  {
    slug: "media-kuala-lumpur",
    title: "Media and Communication",
    subject: "Media",
    level: "Undergraduate",
    universitySlug: "demo-university-kuala-lumpur",
    country: "Malaysia",
    city: "Kuala Lumpur",
    duration: "3 years (demo)",
    intake: ["March", "October"],
    demoTuition: { amount: 17000, currency: "MYR", period: "per year (demo)" },
    overview: "Illustrative course page with sample intake and tuition fields.",
    isDemo: true,
  },
  {
    slug: "hospitality-penang",
    title: "Hospitality Management",
    subject: "Hospitality",
    level: "Undergraduate",
    universitySlug: "demo-campus-penang",
    country: "Malaysia",
    city: "George Town",
    duration: "3 years (demo)",
    intake: ["January", "September"],
    demoTuition: { amount: 16000, currency: "MYR", period: "per year (demo)" },
    overview: "Sample course content for testing search, filters, and course details.",
    isDemo: true,
  },
  {
    slug: "engineering-johor",
    title: "Engineering",
    subject: "Engineering",
    level: "Undergraduate",
    universitySlug: "demo-institute-johor",
    country: "Malaysia",
    city: "Johor Bahru",
    duration: "4 years (demo)",
    intake: ["February", "September"],
    demoTuition: { amount: 19000, currency: "MYR", period: "per year (demo)" },
    overview: "Fictional listing for interface prototyping, not a confirmed program.",
    isDemo: true,
  },
  {
    slug: "computer-science-selangor",
    title: "Applied Computer Science",
    subject: "Computer Science",
    level: "Undergraduate",
    universitySlug: "demo-college-selangor",
    country: "Malaysia",
    city: "Selangor",
    duration: "3 years (demo)",
    intake: ["April", "October"],
    demoTuition: { amount: 17500, currency: "MYR", period: "per year (demo)" },
    overview: "Illustrative course for demonstrating searchable program data.",
    isDemo: true,
  },
];

export const scholarships: Scholarship[] = [
  {
    slug: "india-merit-demo",
    name: "India Merit Award — Demo",
    country: "India",
    level: ["Undergraduate", "Postgraduate"],
    summary: "A sample scholarship card for testing scholarship search and detail layouts.",
    demoValue: "Demo value: varies",
    eligibilityNote: "Eligibility details must be replaced with verified award criteria.",
    deadlineNote: "Demo deadline — confirm with the awarding institution.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "india-subject-demo",
    name: "Subject Pathway Award — Demo",
    country: "India",
    level: ["Undergraduate"],
    summary: "Illustrative award listing with a subject-focused label.",
    demoValue: "Demo value: partial tuition",
    eligibilityNote: "Sample text only; no real eligibility is being represented.",
    deadlineNote: "Demo deadline — not an active application date.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "malaysia-merit-demo",
    name: "Malaysia Merit Award — Demo",
    country: "Malaysia",
    level: ["Undergraduate", "Postgraduate"],
    summary: "Sample listing to demonstrate country and study-level filters.",
    demoValue: "Demo value: varies",
    eligibilityNote: "Check official award rules once a real scholarship is added.",
    deadlineNote: "Demo deadline — confirm with the awarding institution.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "malaysia-foundation-demo",
    name: "Foundation Progression Award — Demo",
    country: "Malaysia",
    level: ["Foundation"],
    summary: "Illustrative scholarship detail for a foundation-level page template.",
    demoValue: "Demo value: partial tuition",
    eligibilityNote: "Illustrative only; replace with confirmed eligibility information.",
    deadlineNote: "Demo deadline — not an active application date.",
    officialUrl: null,
    isDemo: true,
  },
  {
    slug: "regional-opportunity-demo",
    name: "Regional Student Opportunity — Demo",
    country: "Both",
    level: ["Undergraduate", "Postgraduate"],
    summary: "Sample cross-destination scholarship card for the discovery page.",
    demoValue: "Demo value: varies",
    eligibilityNote: "No real award or eligibility conditions are implied.",
    deadlineNote: "Demo deadline — verify before publishing.",
    officialUrl: null,
    isDemo: true,
  },
];

export const resources: Resource[] = [
  {
    slug: "study-abroad-first-steps",
    title: "Your first steps toward studying abroad",
    category: "Planning",
    readTime: "5 min",
    summary: "A starting-point guide for turning a broad idea into a manageable plan.",
    sections: [
      "Choose a destination",
      "Explore subjects and study levels",
      "Build a timeline",
      "List questions to research",
    ],
    isDemo: true,
  },
  {
    slug: "course-comparison-checklist",
    title: "Course comparison checklist",
    category: "Choosing a course",
    readTime: "4 min",
    summary: "Compare course structure, location, costs, and support in one place.",
    sections: [
      "Course content",
      "Entry requirements",
      "Location and student life",
      "Costs to confirm",
    ],
    isDemo: true,
  },
  {
    slug: "university-research-guide",
    title: "How to research a university",
    category: "Choosing a university",
    readTime: "6 min",
    summary: "A practical framework for checking university information and official sources.",
    sections: [
      "Check the official institution site",
      "Review the course page",
      "Compare support services",
      "Record unanswered questions",
    ],
    isDemo: true,
  },
  {
    slug: "application-document-checklist",
    title: "Application document checklist",
    category: "Applications",
    readTime: "5 min",
    summary: "A planning checklist of document types students may need to confirm.",
    sections: [
      "Create a document inventory",
      "Check translation requirements",
      "Confirm formats with the institution",
      "Keep copies organized",
    ],
    isDemo: true,
  },
  {
    slug: "budget-planner-guide",
    title: "Build a study budget",
    category: "Budgeting",
    readTime: "7 min",
    summary: "Plan a budget by separating one-time setup costs from ongoing expenses.",
    sections: [
      "Tuition and fees",
      "Housing and food",
      "Travel and setup",
      "Emergency buffer",
      "Confirm currency and dates",
    ],
    isDemo: true,
  },
  {
    slug: "scholarship-search-tips",
    title: "A more organized scholarship search",
    category: "Scholarships",
    readTime: "4 min",
    summary: "Track award criteria, closing dates, required documents, and official links.",
    sections: [
      "Search by destination and level",
      "Check official criteria",
      "Track deadlines",
      "Prepare application materials",
    ],
    isDemo: true,
  },
  {
    slug: "student-visa-prep",
    title: "Preparing to research visa requirements",
    category: "Visa planning",
    readTime: "5 min",
    summary:
      "A general research checklist. Requirements vary and must be checked through official sources.",
    sections: [
      "Identify the correct official authority",
      "Check current requirements",
      "Record document instructions",
      "Avoid relying on outdated posts",
    ],
    isDemo: true,
  },
  {
    slug: "pre-departure-checklist",
    title: "Pre-departure planning checklist",
    category: "Pre-departure",
    readTime: "6 min",
    summary: "Organize practical tasks to complete after confirming your study plans.",
    sections: [
      "Travel documents",
      "Accommodation plan",
      "Packing and essentials",
      "Arrival contacts",
      "First-week tasks",
    ],
    isDemo: true,
  },
  {
    slug: "parents-guide",
    title: "A planning guide for families",
    category: "Family guide",
    readTime: "6 min",
    summary: "A shared checklist for discussing study choices, costs, and practical planning.",
    sections: [
      "Compare options together",
      "Discuss the budget",
      "Review official information",
      "Agree on check-in points",
    ],
    isDemo: true,
  },
  {
    slug: "intake-planning",
    title: "Make an intake planning calendar",
    category: "Planning",
    readTime: "3 min",
    summary: "Map research, applications, document preparation, and follow-ups against an intake.",
    sections: [
      "Choose a target intake",
      "Work backward from deadlines",
      "Add document lead time",
      "Review the calendar weekly",
    ],
    isDemo: true,
  },
];

export const events: EventItem[] = [
  {
    slug: "destination-discovery-demo",
    title: "India and Malaysia: destination discovery",
    format: "Online",
    location: "Online — demo event",
    dateLabel: "Date to be announced",
    summary: "Sample event page for testing registration flows and event cards.",
    isDemo: true,
  },
  {
    slug: "course-planning-demo",
    title: "How to compare courses and universities",
    format: "Online",
    location: "Online — demo event",
    dateLabel: "Date to be announced",
    summary: "Illustrative session listing with a sample description and registration destination.",
    isDemo: true,
  },
  {
    slug: "dhaka-student-meetup-demo",
    title: "Study planning meetup",
    format: "In person",
    location: "Dhaka — demo location",
    dateLabel: "Date to be announced",
    summary: "Demo listing only. No real event is currently scheduled.",
    isDemo: true,
  },
];

export const services: Service[] = [
  {
    slug: "study-planning",
    title: "Study planning",
    summary: "Organize your goals, destination research, and next steps.",
    steps: [
      "Discuss study goals",
      "Explore destination and subject options",
      "Create a research checklist",
    ],
  },
  {
    slug: "course-shortlisting",
    title: "Course shortlisting",
    summary: "Build a shortlist to compare courses and institutions.",
    steps: [
      "Set comparison criteria",
      "Review course details",
      "Save questions for each institution",
    ],
  },
  {
    slug: "application-support",
    title: "Application support",
    summary: "Understand the application process and organize follow-up tasks.",
    steps: ["Review application instructions", "Create a task list", "Track submitted items"],
  },
  {
    slug: "document-guidance",
    title: "Document guidance",
    summary: "Plan which documents to check and prepare for a specific application.",
    steps: [
      "Review official instructions",
      "Make a document inventory",
      "Confirm formats and deadlines",
    ],
  },
  {
    slug: "scholarship-guidance",
    title: "Scholarship guidance",
    summary: "Organize scholarship research and application deadlines.",
    steps: [
      "Identify relevant awards",
      "Check official criteria",
      "Track deadlines and requirements",
    ],
  },
  {
    slug: "pre-departure-support",
    title: "Pre-departure planning",
    summary: "Work through practical preparation tasks after confirming your plans.",
    steps: [
      "Review arrival tasks",
      "Organize key documents",
      "Prepare a first-week checklist",
    ],
  },
];

export const studentJourney = [
  {
    slug: "explore",
    number: "01",
    title: "Explore",
    summary: "Get clear on your goals, subjects, and possible destinations.",
    actions: ["Browse destination guides", "Explore subjects", "Read planning resources"],
    relatedResources: ["study-abroad-first-steps", "parents-guide"],
    relatedServices: ["study-planning"],
    primaryTool: { label: "Explore destinations", href: "/destinations" },
  },
  {
    slug: "compare",
    number: "02",
    title: "Compare",
    summary: "Use consistent criteria to compare courses and institutions.",
    actions: ["Filter course options", "Review university profiles", "Compare costs to verify"],
    relatedResources: ["course-comparison-checklist", "university-research-guide", "budget-planner-guide"],
    relatedServices: ["course-shortlisting", "scholarship-guidance"],
    primaryTool: { label: "Open Course Finder", href: "/courses" },
  },
  {
    slug: "shortlist",
    number: "03",
    title: "Shortlist",
    summary: "Save promising options and keep questions in one place.",
    actions: ["Save courses", "Save universities", "Create a question list"],
    relatedResources: ["course-comparison-checklist", "scholarship-search-tips"],
    relatedServices: ["course-shortlisting"],
    primaryTool: { label: "View Saved & Compare", href: "/saved" },
  },
  {
    slug: "apply",
    number: "04",
    title: "Apply",
    summary: "Check official application instructions and organize your tasks.",
    actions: ["Review entry requirements", "Prepare document checklist", "Track target dates"],
    relatedResources: ["application-document-checklist", "intake-planning"],
    relatedServices: ["application-support", "document-guidance"],
    primaryTool: { label: "Explore University Directory", href: "/universities" },
  },
  {
    slug: "review-next-steps",
    number: "05",
    title: "Review next steps",
    summary: "Follow up on decisions and confirm what needs attention next.",
    actions: ["Record updates", "Check official instructions", "Refresh your task list"],
    relatedResources: ["student-visa-prep", "budget-planner-guide"],
    relatedServices: ["application-support", "scholarship-guidance"],
    primaryTool: { label: "Search Scholarships", href: "/scholarships" },
  },
  {
    slug: "prepare",
    number: "06",
    title: "Prepare",
    summary: "Plan travel, arrival, and the practical tasks before departure.",
    actions: ["Use the pre-departure checklist", "Plan arrival details", "Save important contacts"],
    relatedResources: ["pre-departure-checklist", "student-visa-prep", "parents-guide"],
    relatedServices: ["pre-departure-support"],
    primaryTool: { label: "Book a consultation", href: "/book-consultation" },
  },
] as const;

export const siteNavigation = [
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "All destinations", href: "/destinations" },
      { label: "Study in India", href: "/destinations/india" },
      { label: "Study in Malaysia", href: "/destinations/malaysia" },
    ],
  },
  {
    label: "Find your path",
    href: "/courses",
    children: [
      { label: "Find a course", href: "/courses" },
      { label: "Find a university", href: "/universities" },
      { label: "Find a scholarship", href: "/scholarships" },
      { label: "Site-wide search", href: "/search" },
    ],
  },
  {
    label: "Student journey",
    href: "/student-journey",
    children: [
      { label: "Overview (all 6 stages)", href: "/student-journey" },
      ...studentJourney.map((step) => ({
        label: `${step.number} · ${step.title}`,
        href: `/student-journey/${step.slug}`,
      })),
    ],
  },
  {
    label: "Support",
    href: "/services",
    children: [
      { label: "Student services", href: "/services" },
      { label: "Resources", href: "/resources" },
      { label: "Events", href: "/events" },
      { label: "Student stories", href: "/stories" },
    ],
  },
  { label: "About", href: "/about", children: [] },
];

export type CourseFilters = {
  query?: string;
  country?: string;
  subject?: string;
  level?: string;
  intake?: string;
};

export function searchCourses(filters: CourseFilters = {}) {
  const query = filters.query?.trim().toLowerCase();

  return courses.filter((course) => {
    const university = universities.find((item) => item.slug === course.universitySlug);
    const searchableText = [
      course.title,
      course.subject,
      course.level,
      course.country,
      course.city,
      university?.name ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || searchableText.includes(query)) &&
      (!filters.country || course.country === filters.country) &&
      (!filters.subject || course.subject === filters.subject) &&
      (!filters.level || course.level === filters.level) &&
      (!filters.intake || course.intake.includes(filters.intake))
    );
  });
}

export function searchUniversities(query = "", country = "", subject = "", level = "") {
  const normalizedQuery = query.trim().toLowerCase();

  return universities.filter((university) => {
    const searchableText = [
      university.name,
      university.city,
      university.country,
      ...university.subjects,
      ...university.levels,
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!normalizedQuery || searchableText.includes(normalizedQuery)) &&
      (!country || university.country === country) &&
      (!subject || university.subjects.includes(subject)) &&
      (!level || university.levels.includes(level))
    );
  });
}

export function searchScholarships(query = "", country = "", level = "") {
  const normalizedQuery = query.trim().toLowerCase();

  return scholarships.filter((scholarship) => {
    const searchableText = [
      scholarship.name,
      scholarship.country,
      scholarship.summary,
      scholarship.demoValue,
      ...scholarship.level,
    ]
      .join(" ")
      .toLowerCase();

    const countryMatches =
      !country || scholarship.country === country || scholarship.country === "Both";
    const levelMatches = !level || scholarship.level.includes(level);

    return (
      (!normalizedQuery || searchableText.includes(normalizedQuery)) &&
      countryMatches &&
      levelMatches
    );
  });
}

export function searchResources(query = "", category = "") {
  const normalizedQuery = query.trim().toLowerCase();
  return resources.filter((resource) => {
    const text = [
      resource.title,
      resource.category,
      resource.summary,
      ...resource.sections,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!normalizedQuery || text.includes(normalizedQuery)) &&
      (!category || resource.category === category)
    );
  });
}

export function searchEvents(query = "", format = "") {
  const normalizedQuery = query.trim().toLowerCase();
  return events.filter((eventItem) => {
    const text = [
      eventItem.title,
      eventItem.format,
      eventItem.location,
      eventItem.summary,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!normalizedQuery || text.includes(normalizedQuery)) &&
      (!format || eventItem.format === format)
    );
  });
}

export function searchSite(query: string) {
  return {
    courses: searchCourses({ query }),
    universities: searchUniversities(query),
    scholarships: searchScholarships(query),
    resources: searchResources(query),
    events: searchEvents(query),
  };
}

export function formatTuition(tuition: Course["demoTuition"]) {
  const formatted = new Intl.NumberFormat("en", {
    style: "currency",
    currency: tuition.currency,
    maximumFractionDigits: 0,
  }).format(tuition.amount);
  return `${formatted} ${tuition.period}`;
}

export function getUniversity(slug: string) {
  return universities.find((university) => university.slug === slug);
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getCoursesForUniversity(universitySlug: string) {
  return courses.filter((course) => course.universitySlug === universitySlug);
}

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}

export function getResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}

export function getScholarship(slug: string) {
  return scholarships.find((scholarship) => scholarship.slug === slug);
}

export function getEvent(slug: string) {
  return events.find((eventItem) => eventItem.slug === slug);
}

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getJourneyStep(slug: string) {
  return studentJourney.find((step) => step.slug === slug);
}
