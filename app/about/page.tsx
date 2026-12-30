import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon, ShieldCheckIcon } from "@/components/Icons";
import { courses, scholarships, SITE_CONFIG, universities } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Elsewhere Bangladesh",
  description:
    "How Elsewhere Bangladesh helps students research accredited Indian and Malaysian universities using verified official sources.",
};

export default function AboutPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "About" }]} />

      <header className="page-header">
        <p className="eyebrow">About {SITE_CONFIG.fullName}</p>
        <h1>
          Transparent admissions advice built on <em>verified data.</em>
        </h1>
        <p className="lead">
          Choosing an overseas degree is one of the largest academic and
          financial decisions a Bangladeshi family makes. We built Elsewhere
          Bangladesh so students can verify accreditations, official portals,
          and full BDT budgets before committing to any application.
        </p>
      </header>

      <div className="grid-3" style={{ marginBottom: "2.2rem" }}>
        <article className="surface-card">
          <p className="eyebrow">01 · Direct Verification</p>
          <h2 className="card-title" style={{ marginTop: "0.45rem" }}>
            {universities.length} official university links
          </h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>
            Every institution in our directory—50 in India and 50 in
            Malaysia—links directly to its verified official portal alongside
            UGC/NAAC or MOHE/MQA accreditation context.
          </p>
        </article>

        <article className="surface-card">
          <p className="eyebrow">02 · Honest Cost Clarity</p>
          <h2 className="card-title" style={{ marginTop: "0.45rem" }}>
            BDT &amp; local-currency transparency
          </h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>
            We show approximate annual tuition in INR/MYR alongside indicative
            BDT equivalents, separating tuition from housing, flights, and
            visa outlays so families never face surprise costs.
          </p>
        </article>

        <article className="surface-card">
          <p className="eyebrow">03 · Student-First Process</p>
          <h2 className="card-title" style={{ marginTop: "0.45rem" }}>
            {courses.length} programs &amp; {scholarships.length} funding routes
          </h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>
            From ICCR Suborno Jayanti and Malaysia MIS to UK/Australian branch
            campuses, we compare public and private routes objectively based on
            your academic profile.
          </p>
        </article>
      </div>

      <section className="dark-panel">
        <div className="journey-split" style={{ alignItems: "center" }}>
          <div>
            <span className="verified-chip" style={{ marginBottom: "0.8rem" }}>
              <ShieldCheckIcon size={14} /> Editorial Standard
            </span>
            <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", marginBottom: "0.6rem" }}>
              Ready to evaluate your academic profile?
            </h2>
            <p style={{ marginBottom: 0 }}>
              Visit our Banani advisory desk or schedule an online Zoom session
              with your parents to compare shortlists.
            </p>
          </div>
          <div className="actions-row" style={{ marginTop: 0, justifyContent: "flex-end" }}>
            <Link className="button button-light" href="/book-consultation">
              Book Consultation <ArrowUpRightIcon size={15} />
            </Link>
            <Link className="button button-outline" href="/universities" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
              Browse 100 Universities
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
