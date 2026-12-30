export { universities, type University, type UniversityType } from "./data/universities";
export { courses, type Course } from "./data/courses";
export { scholarships, type Scholarship, type ScholarshipCategory } from "./data/scholarships";
export { resources, type Resource, type GuideSection } from "./data/guides";
export {
  SITE_CONFIG,
  destinations,
  events,
  services,
  studentJourney,
  caseWalkthroughs,
  siteNavigation,
  toIndicativeBDT,
  formatMoney,
  type Destination,
  type EventItem,
  type Service,
  type CaseWalkthrough,
} from "./data/site";

import { universities, type UniversityType } from "./data/universities";
import { courses, type Course } from "./data/courses";
import { scholarships, type ScholarshipCategory } from "./data/scholarships";
import { resources } from "./data/guides";
import {
  destinations,
  events,
  services,
  studentJourney,
  toIndicativeBDT,
  formatMoney,
} from "./data/site";

export type CourseFilters = {
  query?: string;
  country?: string;
  subject?: string;
  level?: string;
  intake?: string;
  sort?: "relevance" | "tuition-asc" | "tuition-desc" | "alpha" | "duration-asc";
};

export function searchCourses(filters: CourseFilters = {}) {
  const query = filters.query?.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    const university = universities.find((u) => u.slug === course.universitySlug);
    const searchable = [
      course.title,
      course.credential,
      course.subject,
      course.level,
      course.country,
      course.city,
      university?.name ?? "",
      university?.shortName ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || searchable.includes(query)) &&
      (!filters.country || course.country === filters.country) &&
      (!filters.subject || course.subject === filters.subject) &&
      (!filters.level || course.level === filters.level) &&
      (!filters.intake || course.intake.includes(filters.intake))
    );
  });

  const sorted = [...filtered];
  if (filters.sort === "tuition-asc") {
    sorted.sort(
      (a, b) =>
        toIndicativeBDT(a.annualTuition.amount, a.annualTuition.currency) -
        toIndicativeBDT(b.annualTuition.amount, b.annualTuition.currency)
    );
  } else if (filters.sort === "tuition-desc") {
    sorted.sort(
      (a, b) =>
        toIndicativeBDT(b.annualTuition.amount, b.annualTuition.currency) -
        toIndicativeBDT(a.annualTuition.amount, a.annualTuition.currency)
    );
  } else if (filters.sort === "alpha") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (filters.sort === "duration-asc") {
    sorted.sort((a, b) => a.durationYears - b.durationYears);
  }
  return sorted;
}

export type UniversityFilters = {
  query?: string;
  country?: string;
  type?: UniversityType | "";
  city?: string;
  subject?: string;
  level?: string;
  sort?: "alpha" | "oldest" | "newest" | "courses";
};

export function searchUniversities(filters: UniversityFilters = {}) {
  const query = filters.query?.trim().toLowerCase();

  const filtered = universities.filter((uni) => {
    const searchable = [
      uni.name,
      uni.shortName,
      uni.city,
      uni.state,
      uni.country,
      uni.type,
      uni.accreditation,
      ...uni.subjects,
      ...uni.levels,
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || searchable.includes(query)) &&
      (!filters.country || uni.country === filters.country) &&
      (!filters.type || uni.type === filters.type) &&
      (!filters.city || uni.city === filters.city) &&
      (!filters.subject || uni.subjects.includes(filters.subject)) &&
      (!filters.level || uni.levels.includes(filters.level))
    );
  });

  const sorted = [...filtered];
  if (filters.sort === "oldest") {
    sorted.sort((a, b) => a.established - b.established);
  } else if (filters.sort === "newest") {
    sorted.sort((a, b) => b.established - a.established);
  } else if (filters.sort === "courses") {
    sorted.sort(
      (a, b) =>
        getCoursesForUniversity(b.slug).length -
        getCoursesForUniversity(a.slug).length
    );
  } else {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  return sorted;
}

export function searchScholarships(
  query = "",
  country = "",
  level = "",
  category: ScholarshipCategory | "" = ""
) {
  const q = query.trim().toLowerCase();
  return scholarships.filter((award) => {
    const searchable = [
      award.name,
      award.provider,
      award.country,
      award.category,
      award.coverage,
      award.summary,
      ...award.levels,
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!q || searchable.includes(q)) &&
      (!country || award.country === country) &&
      (!level || award.levels.includes(level)) &&
      (!category || award.category === category)
    );
  });
}

export function searchResources(query = "", category = "") {
  const q = query.trim().toLowerCase();
  return resources.filter((res) => {
    const searchable = [
      res.title,
      res.category,
      res.summary,
      ...res.sections.map((s) => `${s.heading} ${s.body}`),
    ]
      .join(" ")
      .toLowerCase();
    return (!q || searchable.includes(q)) && (!category || res.category === category);
  });
}

export function searchEvents(query = "", format = "") {
  const q = query.trim().toLowerCase();
  return events.filter((ev) => {
    const searchable = [ev.title, ev.format, ev.location, ev.summary]
      .join(" ")
      .toLowerCase();
    return (!q || searchable.includes(q)) && (!format || ev.format === format);
  });
}

export function searchSite(query: string) {
  return {
    universities: searchUniversities({ query }),
    courses: searchCourses({ query }),
    scholarships: searchScholarships(query),
    resources: searchResources(query),
    events: searchEvents(query),
  };
}

export function formatCourseTuition(
  tuition: Course["annualTuition"],
  displayMode: "local" | "bdt" = "local"
) {
  if (displayMode === "bdt") {
    const bdt = toIndicativeBDT(tuition.amount, tuition.currency);
    return `~${formatMoney(bdt, "BDT")} / yr`;
  }
  return `${formatMoney(tuition.amount, tuition.currency)} / yr`;
}

export function getUniversity(slug: string) {
  return universities.find((u) => u.slug === slug);
}

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getCoursesForUniversity(universitySlug: string) {
  return courses.filter((c) => c.universitySlug === universitySlug);
}

export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}

export function getScholarship(slug: string) {
  return scholarships.find((s) => s.slug === slug);
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getJourneyStep(slug: string) {
  return studentJourney.find((s) => s.slug === slug);
}
