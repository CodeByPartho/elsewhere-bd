import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Placeholder privacy policy structure for Elsewhere Bangladesh — replace with verified legal terms before launch.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Privacy policy" }]} />

      <section className="page-hero">
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy.</h1>
        <p className="hero-intro">
          Publish your verified privacy policy before launch explaining what
          student information you collect, how it is stored, and how students
          can request access or deletion.
        </p>
        <DemoNotice message="Starter legal placeholder: have your final privacy policy reviewed for your consultancy's actual data practices before going live." />
      </section>

      <section className="section">
        <div className="card-grid">
          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              01 · Data collected
            </p>
            <h2>Enquiries, bookings &amp; browser storage</h2>
            <p className="muted-text">
              In demo mode, forms do not transmit data externally and your saved
              shortlist is kept solely in your browser’s{" "}
              <code>localStorage</code>. Update this section once backend forms
              or analytics are connected.
            </p>
          </article>
          <article className="content-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              02 · Contact &amp; deletion
            </p>
            <h2>Student privacy requests</h2>
            <p className="muted-text">
              Provide a dedicated privacy email address, data retention
              schedule, and disclosure of any CRM or university application
              sharing before launch.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
