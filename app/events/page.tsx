import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Events & Workshops",
  description:
    "Illustrative online and in-person study planning sessions for students in Bangladesh.",
};

export default function EventsPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Events" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-hero">
            <p className="muted-text">Loading events…</p>
          </div>
        }
      >
        <EventsClient />
      </Suspense>
    </main>
  );
}
