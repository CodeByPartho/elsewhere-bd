import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Site-Wide Search — 100 Universities, Courses & Scholarships",
  description:
    "Search across 100 verified Indian and Malaysian universities, 60 courses, 14 scholarships, guides, and upcoming info sessions.",
};

export default function SearchPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Search" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading search…</p>
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </main>
  );
}
