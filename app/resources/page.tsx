import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ResourcesClient from "./ResourcesClient";

export const metadata: Metadata = {
  title: "Visa, Budget & Admissions Guides for Bangladeshi Students",
  description:
    "In-depth guides on IVAC Indian Student Visas, Malaysia EMGS Student Passes, BDT study budgets, IELTS/MOI rules, and document attestation.",
};

export default function ResourcesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Guides & Checklists" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading guides…</p>
          </div>
        }
      >
        <ResourcesClient />
      </Suspense>
    </main>
  );
}
