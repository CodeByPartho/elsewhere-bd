import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy — Elsewhere Bangladesh",
  description:
    "How Elsewhere Bangladesh collects, stores, and protects student enquiry and consultation data.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <header className="page-header">
        <p className="eyebrow">Legal · Effective December 2026</p>
        <h1>Privacy Policy</h1>
        <p className="lead">
          {SITE_CONFIG.fullName} respects student and parent privacy. This
          policy explains what data we collect through our website, how we use
          it, and how you can request updates or deletion.
        </p>
      </header>

      <article className="surface-card article-prose" style={{ maxWidth: "820px" }}>
        <div className="article-section">
          <h2>1. Information You Provide</h2>
          <p>
            When you submit a consultation booking, general enquiry, or info
            session registration, we collect the contact and academic details
            you enter (such as name, email, phone/WhatsApp number, destination
            preference, study level, and notes) solely to respond to your
            request.
          </p>
        </div>

        <div className="article-section">
          <h2>2. Browser Storage for Saved Shortlists</h2>
          <p>
            Your Saved Courses and Saved Universities shortlist is stored
            locally inside your browser&apos;s <code>localStorage</code> so you
            can compare institutions without creating an account. Clearing your
            browser storage or clicking &ldquo;Clear all&rdquo; removes it
            immediately.
          </p>
        </div>

        <div className="article-section">
          <h2>3. Data Sharing &amp; Retention</h2>
          <p>
            We never sell student contact details to third-party brokers. Your
            enquiry information is accessed only by our advisory staff to
            deliver counselling support, and only shared with a university
            admissions office once you explicitly instruct us to assist with an
            application.
          </p>
        </div>

        <div className="article-section">
          <h2>4. Access &amp; Deletion Requests</h2>
          <p>
            To update or permanently delete any submitted enquiry record, email{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              style={{ color: "var(--accent)", fontWeight: 600 }}
            >
              {SITE_CONFIG.email}
            </a>{" "}
            with your booking reference ID.
          </p>
        </div>
      </article>
    </main>
  );
}
