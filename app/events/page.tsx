import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Info Sessions & Dhaka Profile Clinics",
  description:
    "Register for upcoming 2027 study-abroad webinars and Banani Dhaka 1-on-1 profile evaluation sessions.",
};

export default function EventsPage() {
  return (
    <main>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Info Sessions" }]} />
      </div>
      <Suspense
        fallback={
          <div className="wrap page-header">
            <p className="muted-text">Loading sessions…</p>
          </div>
        }
      >
        <EventsClient />
      </Suspense>
    </main>
  );
}
