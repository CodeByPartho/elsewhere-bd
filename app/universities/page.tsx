import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import UniversityDirectoryClient from "./UniversityDirectoryClient";

export const metadata: Metadata = {
  title: "Find a University",
  description:
    "Browse illustrative university profiles in India and Malaysia and compare linked demo courses.",
};

export default function UniversitiesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Universities" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading university directory…</p>
          </div>
        }
      >
        <UniversityDirectoryClient />
      </Suspense>
    </main>
  );
}
