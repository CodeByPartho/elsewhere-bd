import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { ArrowUpRightIcon } from "@/components/Icons";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Elsewhere Bangladesh",
  description:
    "Contact our Dhaka international education advisory team with questions about studying in India or Malaysia.",
};

export default function ContactPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <header className="page-header">
        <p className="eyebrow">Contact Desk</p>
        <h1>
          Speak with our <em>Dhaka advisors.</em>
        </h1>
        <p className="lead">
          Send a quick question about entry criteria, scholarships, or fees—or
          schedule a structured 1-on-1 profile review directly.
        </p>
      </header>

      <section className="detail-layout">
        <article className="surface-card">
          <p className="eyebrow">Direct Enquiry</p>
          <h2 style={{ fontSize: "1.35rem", margin: "0.35rem 0 1rem" }}>
            Send a message
          </h2>
          <InquiryForm mode="contact" submitLabel="Send Enquiry" />
        </article>

        <aside className="detail-sidebar">
          <div className="surface-card">
            <p className="eyebrow">Office &amp; Hours</p>
            <dl className="spec-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <dt>Dhaka Office</dt>
                <dd>{SITE_CONFIG.office}</dd>
              </div>
              <div>
                <dt>Advisory Email</dt>
                <dd>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone / WhatsApp</dt>
                <dd>{SITE_CONFIG.phone}</dd>
              </div>
              <div>
                <dt>Working Hours</dt>
                <dd>{SITE_CONFIG.hours}</dd>
              </div>
            </dl>
            <Link className="button button-dark button-sm" href="/book-consultation">
              Book Structured Consultation <ArrowUpRightIcon size={14} />
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
