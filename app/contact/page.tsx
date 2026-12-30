import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Elsewhere Bangladesh about studying in India or Malaysia.",
};

export default function ContactPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>
          Let’s talk about your <em>study plans.</em>
        </h1>
        <p className="hero-intro">
          Send a general question using the demo form below, or switch to the
          consultation request page if you want a structured planning session.
        </p>
        <DemoNotice message="Replace the sample contact details below with your verified phone, email, Dhaka/regional office addresses, and hours before launch." />
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">Send a note (demo)</p>
          <h2>General enquiry</h2>
          <InquiryForm mode="contact" submitLabel="Send demo message" />
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Contact details (replace before launch)
            </p>
            <h3>Office &amp; hours</h3>
            <dl className="spec-list" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <dt>Office location</dt>
                <dd>Dhaka, Bangladesh (placeholder — add full address)</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>Replace with verified consultancy email</dd>
              </div>
              <div>
                <dt>Phone / WhatsApp</dt>
                <dd>Replace with verified Bangladesh phone number</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Add verified local business hours (BST)</dd>
              </div>
            </dl>
            <Link className="button button-dark" href="/book-consultation">
              Book a consultation ↗
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
