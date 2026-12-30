import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import UniversityDirectoryClient from "./UniversityDirectoryClient";

export const metadata: Metadata = {
  title: "100 Verified Universities — India & Malaysia Directory",
  description:
    "Search, filter, and compare 50 accredited Indian universities and 50 accredited Malaysian universities with direct official portal links.",
};

export default function UniversitiesPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "100 Universities" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading university directory…</p>
          </div>
        }
      >
        <UniversityDirectoryClient />
      </Suspense>
    </main>
  );
}
