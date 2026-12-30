import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import BookConsultationClient from "./BookConsultationClient";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request a study-abroad planning conversation for students in Bangladesh exploring India and Malaysia.",
};

export default function BookConsultationPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Book a consultation" }]} />

      <section className="page-hero">
        <p className="eyebrow">No pressure · Just a conversation</p>
        <h1>
          Book a <em>planning consultation.</em>
        </h1>
        <p className="hero-intro">
          Share your target destination, study level, and questions. Connect
          this form to a live appointment calendar or advisor inbox before
          advertising bookings publicly.
        </p>
        <DemoNotice message="Demo booking workflow: submissions validate inputs and show a simulated confirmation state without sending data externally." />
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">Consultation request (demo)</p>
          <h2>Tell us about your plans</h2>
          <Suspense fallback={<p className="muted-text">Loading form…</p>}>
            <BookConsultationClient />
          </Suspense>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              How to prepare
            </p>
            <h3>Helpful items to bring</h3>
            <ul className="step-list" style={{ marginBottom: "1rem" }}>
              <li>
                <span className="step-num">01</span>
                <div>Your current academic stage and subject interests</div>
              </li>
              <li>
                <span className="step-num">02</span>
                <div>Preferred destination (India, Malaysia, or undecided)</div>
              </li>
              <li>
                <span className="step-num">03</span>
                <div>Any saved courses or questions about costs and intakes</div>
              </li>
            </ul>
            <Link className="text-link" href="/saved">
              Review your saved shortlist →
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
