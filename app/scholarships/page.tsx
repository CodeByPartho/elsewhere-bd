import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScholarshipFinderClient from "./ScholarshipFinderClient";

export const metadata: Metadata = {
  title: "Scholarships for Bangladeshi Students — India & Malaysia",
  description:
    "Compare ICCR Suborno Jayanti, Study in India fee waivers, Malaysia MIS & MTCP, and university merit scholarships with verified official portal links.",
};

export default function ScholarshipsPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Scholarships" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading scholarships…</p>
          </div>
        }
      >
        <ScholarshipFinderClient />
      </Suspense>
    </main>
  );
}
