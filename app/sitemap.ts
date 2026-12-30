import type { MetadataRoute } from "next";
import {
  courses,
  destinations,
  events,
  resources,
  scholarships,
  services,
  SITE_CONFIG,
  studentJourney,
  universities,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/destinations",
    "/universities",
    "/courses",
    "/scholarships",
    "/tools/budget-calculator",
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
    ...universities.map((u) => `/universities/${u.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...scholarships.map((s) => `/scholarships/${s.slug}`),
    ...studentJourney.map((j) => `/student-journey/${j.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...resources.map((r) => `/resources/${r.slug}`),
    ...events.map((e) => `/events/${e.slug}`),
  ];

  const now = new Date();
  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${SITE_CONFIG.baseUrl}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
