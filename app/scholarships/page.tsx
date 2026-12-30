import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScholarshipFinderClient from "./ScholarshipFinderClient";

export const metadata: Metadata = {
  title: "Find a Scholarship",
  description:
    "Search illustrative demo scholarship listings for students in Bangladesh exploring India and Malaysia.",
};

export default function ScholarshipsPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Scholarships" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading scholarship finder…</p>
          </div>
        }
      >
        <ScholarshipFinderClient />
      </Suspense>
    </main>
  );
}
