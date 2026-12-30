import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search across demo courses, universities, scholarships, planning guides, and events.",
};

export default function SearchPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Search" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading site search…</p>
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </main>
  );
}
