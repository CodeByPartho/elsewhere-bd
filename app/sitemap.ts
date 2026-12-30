import type { MetadataRoute } from "next";
import {
  courses,
  destinations,
  events,
  resources,
  scholarships,
  services,
  studentJourney,
  universities,
} from "@/lib/content";

const BASE_URL = "https://elsewhere-bd.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/destinations",
    "/courses",
    "/universities",
    "/scholarships",
    "/student-journey",
    "/services",
    "/resources",
    "/events",
    "/stories",
    "/about",
    "/contact",
    "/book-consultation",
    "/search",
    "/saved",
    "/privacy",
  ];

  const dynamicRoutes = [
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...universities.map((u) => `/universities/${u.slug}`),
    ...scholarships.map((s) => `/scholarships/${s.slug}`),
    ...studentJourney.map((j) => `/student-journey/${j.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...resources.map((r) => `/resources/${r.slug}`),
    ...events.map((e) => `/events/${e.slug}`),
  ];

  const now = new Date();
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${BASE_URL}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
