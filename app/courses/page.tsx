import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CourseFinderClient from "./CourseFinderClient";

export const metadata: Metadata = {
  title: "Course Finder — India & Malaysia Programs",
  description:
    "Search and filter 60 undergraduate, foundation, and postgraduate courses across accredited universities in India and Malaysia.",
};

export default function CoursesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Course Finder" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading course finder…</p>
          </div>
        }
      >
        <CourseFinderClient />
      </Suspense>
    </main>
  );
}
