import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CourseFinderClient from "./CourseFinderClient";

export const metadata: Metadata = {
  title: "Find a Course",
  description:
    "Search and filter demo study-abroad courses in India and Malaysia by subject, study level, and intake.",
};

export default function CoursesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Courses" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading course finder…</p>
          </div>
        }
      >
        <CourseFinderClient />
      </Suspense>
    </main>
  );
}
