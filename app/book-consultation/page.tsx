import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import BookConsultationClient from "./BookConsultationClient";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a Free Study Abroad Consultation",
  description:
    "Schedule an online or Banani Dhaka profile review with an Elsewhere Bangladesh advisor covering India and Malaysia admissions.",
};

export default function BookConsultationPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Book Consultation" }]} />

      <header className="page-header">
        <p className="eyebrow">1-on-1 Advisory Session</p>
        <h1>
          Book a free <em>profile review.</em>
        </h1>
        <p className="lead">
          Share your academic stage, destination preference, and any shortlisted
          universities. You&apos;ll receive an immediate booking reference and
          optional calendar invite (.ics).
        </p>
      </header>

      <section className="detail-layout">
        <article className="surface-card">
          <p className="eyebrow">Session Booking</p>
          <h2 style={{ fontSize: "1.35rem", margin: "0.35rem 0 1rem" }}>
            Your study plans &amp; contact details
          </h2>
          <Suspense fallback={<p className="muted-text">Loading booking form…</p>}>
            <BookConsultationClient />
          </Suspense>
        </article>

        <aside className="detail-sidebar">
          <div className="surface-card">
            <p className="eyebrow">What We Cover in 30 Minutes</p>
            <ul className="step-list" style={{ marginBottom: "1rem" }}>
              <li>
                <span className="step-num">01</span>
                <div>HSC / A-Level / Bachelor&apos;s eligibility audit</div>
              </li>
              <li>
                <span className="step-num">02</span>
                <div>Realistic 4–6 university shortlist across India or Malaysia</div>
              </li>
              <li>
                <span className="step-num">03</span>
                <div>Total BDT budget, scholarship odds, and visa timeline</div>
              </li>
            </ul>
            <Link className="text-link" href="/saved">
              Review your saved shortlist first →
            </Link>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Dhaka Advisory Desk</p>
            <dl className="spec-grid" style={{ gridTemplateColumns: "1fr", marginBottom: 0 }}>
              <div>
                <dt>Office</dt>
                <dd>{SITE_CONFIG.office}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{SITE_CONFIG.hours}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>
    </main>
  );
}
