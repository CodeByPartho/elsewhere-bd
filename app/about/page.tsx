import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Elsewhere Bangladesh and our transparent approach to verified study-abroad information.",
};

export default function AboutPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "About" }]} />

      <section className="page-hero">
        <p className="eyebrow">About us</p>
        <h1>
          Meet the people behind the <em>guidance.</em>
        </h1>
        <p className="hero-intro">
          Introduce your consultancy, your advisors, your verified Bangladesh
          office locations, and the exact scope of support you offer to students
          exploring India and Malaysia.
        </p>
        <DemoNotice message="Starter placeholder copy: replace with your real organization story, team bios, and approved photos before publishing." />
      </section>

      <section className="section">
        <div className="card-grid">
          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              01 · Our approach
            </p>
            <h2>Verified information first</h2>
            <p className="muted-text">
              Every course, university, scholarship, cost estimate, and event
              should be linked to an official source and dated with a
              &ldquo;last verified&rdquo; timestamp before going live.
            </p>
          </article>

          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              02 · Launch checklist
            </p>
            <h2>Replacing demo records in lib/content.ts</h2>
            <p className="muted-text">
              Populate verified officialUrl links, entry criteria, local
              tuition currencies with BDT exchange-rate dates, real event dates,
              and connected booking/contact form endpoints, then disable{" "}
              <code>demoMode.enabled</code>.
            </p>
          </article>
        </div>

        <div className="hero-actions" style={{ marginTop: "2rem" }}>
          <Link className="button button-dark" href="/book-consultation">
            Book a consultation ↗
          </Link>
          <Link className="button button-outline" href="/services">
            Explore student services
          </Link>
        </div>
      </section>
    </main>
  );
}
