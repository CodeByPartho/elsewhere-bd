import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import InquiryForm from "@/components/InquiryForm";
import { events, getEvent } from "@/lib/content";

export function generateStaticParams() {
  return events.map((ev) => ({ slug: ev.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const ev = getEvent(params.slug);
  if (!ev) return { title: "Event not found" };
  return {
    title: ev.title,
    description: ev.summary,
  };
}

export default function EventDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const ev = getEvent(params.slug);
  if (!ev) notFound();

  const otherEvents = events.filter((item) => item.slug !== ev.slug);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Events", href: "/events" },
          { label: ev.title },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">
          Demo event · {ev.format} · {ev.dateLabel}
        </p>
        <h1>{ev.title}</h1>
        <p className="hero-intro">{ev.summary}</p>
        <DemoNotice message="Demo event page: this listing is fictional and for prototyping registration flows only." />
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">Register (demo)</p>
          <h2>Reserve a spot</h2>
          <InquiryForm
            mode="event"
            eventTitle={ev.title}
            submitLabel="Submit demo registration"
          />
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Event details (demo)
            </p>
            <dl className="spec-list" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <dt>Format</dt>
                <dd>{ev.format}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{ev.location}</dd>
              </div>
              <div>
                <dt>Date &amp; time</dt>
                <dd>{ev.dateLabel}</dd>
              </div>
            </dl>
            <Link className="text-link" href="/events">
              ← Back to all events
            </Link>
          </div>

          {otherEvents.length > 0 && (
            <div className="sidebar-card">
              <p className="eyebrow">Other demo sessions</p>
              <div className="footer-col-links" style={{ marginTop: "0.7rem" }}>
                {otherEvents.map((item) => (
                  <Link key={item.slug} href={`/events/${item.slug}`}>
                    {item.title} ↗
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}
