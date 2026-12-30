import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { events, getEvent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ev = getEvent(slug);
  if (!ev) return { title: "Event not found" };
  return {
    title: ev.title,
    description: `${ev.dateLabel} (${ev.location}) — ${ev.summary}`,
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const ev = getEvent(slug);
  if (!ev) notFound();

  const otherEvents = events.filter((item) => item.slug !== ev.slug);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Info Sessions", href: "/events" },
          { label: ev.title },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">
          {ev.format} · {ev.dateLabel} · {ev.timeLabel}
        </p>
        <h1>{ev.title}</h1>
        <p className="lead">{ev.summary}</p>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <p className="eyebrow">Session Agenda</p>
            <h2 style={{ fontSize: "1.35rem", margin: "0.35rem 0 0.5rem" }}>
              What we cover
            </h2>
            <ul className="step-list">
              {ev.agenda.map((point, idx) => (
                <li key={point}>
                  <span className="step-num">0{idx + 1}</span>
                  <div>{point}</div>
                </li>
              ))}
            </ul>
          </article>

          <article className="surface-card">
            <p className="eyebrow">Free Registration</p>
            <h2 style={{ fontSize: "1.35rem", margin: "0.35rem 0 1rem" }}>
              Reserve your spot
            </h2>
            <InquiryForm
              mode="event"
              eventTitle={ev.title}
              eventDateISO={ev.dateISO}
              submitLabel="Confirm Free Registration"
            />
          </article>
        </div>

        <aside className="detail-sidebar">
          <div className="surface-card">
            <p className="eyebrow">Session Details</p>
            <dl className="spec-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <dt>Date</dt>
                <dd>{ev.dateLabel}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{ev.timeLabel}</dd>
              </div>
              <div>
                <dt>Format &amp; Venue</dt>
                <dd>
                  {ev.format} — {ev.location}
                </dd>
              </div>
              <div>
                <dt>Admission</dt>
                <dd>{ev.seatsNote}</dd>
              </div>
            </dl>
            <Link className="text-link" href="/events">
              ← View all upcoming sessions
            </Link>
          </div>

          {otherEvents.length > 0 && (
            <div className="surface-card">
              <p className="eyebrow">Other Upcoming Sessions</p>
              <div className="footer-col-links" style={{ marginTop: "0.65rem" }}>
                {otherEvents.map((item) => (
                  <Link key={item.slug} href={`/events/${item.slug}`}>
                    {item.title}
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
