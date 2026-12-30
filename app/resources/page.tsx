import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ResourcesClient from "./ResourcesClient";

export const metadata: Metadata = {
  title: "Student Resources & Guides",
  description:
    "Planning checklists, budgeting guides, and university research frameworks for students in Bangladesh.",
};

export default function ResourcesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Resources" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading resources…</p>
          </div>
        }
      >
        <ResourcesClient />
      </Suspense>
    </main>
  );
}
