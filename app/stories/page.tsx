import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";

export const metadata: Metadata = {
  title: "Student Stories",
  description:
    "Real student experiences shared with permission for students in Bangladesh exploring India and Malaysia.",
};

export default function StoriesPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Student stories" }]} />

      <section className="page-hero">
        <p className="eyebrow">Student stories</p>
        <h1>
          Real experiences, shared with <em>permission.</em>
        </h1>
        <p className="hero-intro">
          This starter intentionally avoids invented testimonials. Add genuine
          student accounts only after confirming written permission for names,
          photographs, quotes, and study outcomes.
        </p>
        <DemoNotice message="No sample student stories are fabricated in demo mode. Populate approved stories by destination, subject, and stage before launch." />
      </section>

      <section className="section">
        <div className="card-grid">
          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              01 · Organize by journey
            </p>
            <h2>Tag verified stories clearly</h2>
            <p className="muted-text">
              Group published accounts by destination (India or Malaysia),
              subject area, study level, and intake year so future students can
              filter relevant experiences.
            </p>
          </article>
          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              02 · Consent &amp; submission
            </p>
            <h2>Share your experience</h2>
            <p className="muted-text">
              Explain clearly how alumni or current students can submit a story
              and how their details will be reviewed and displayed.
            </p>
            <Link
              className="text-link"
              href="/contact"
              style={{ marginTop: "1rem" }}
            >
              Contact the team →
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
