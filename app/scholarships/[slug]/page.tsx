import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import { getScholarship, scholarships } from "@/lib/content";

export function generateStaticParams() {
  return scholarships.map((award) => ({ slug: award.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const award = getScholarship(params.slug);
  if (!award) return { title: "Scholarship not found" };
  return {
    title: award.name,
    description: award.summary,
  };
}

export default function ScholarshipDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const award = getScholarship(params.slug);
  if (!award) notFound();

  const related = scholarships.filter((s) => s.slug !== award.slug).slice(0, 3);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Scholarships", href: "/scholarships" },
          { label: award.name },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">
          Demo scholarship ·{" "}
          {award.country === "Both" ? "India & Malaysia" : award.country}
        </p>
        <h1>{award.name}</h1>
        <p className="hero-intro">{award.summary}</p>
        <DemoNotice message="Illustrative scholarship record only. Replace with verified eligibility, award value, closing date, last-checked date, and officialUrl before publishing." />
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">Award details (demo)</p>
          <h2>Funding summary</h2>
          <dl className="spec-list">
            <div>
              <dt>Destination</dt>
              <dd>
                {award.country === "Both" ? "India & Malaysia" : award.country}
              </dd>
            </div>
            <div>
              <dt>Study levels</dt>
              <dd>{award.level.join(", ")}</dd>
            </div>
            <div>
              <dt>Illustrative value</dt>
              <dd>{award.demoValue}</dd>
            </div>
            <div>
              <dt>Official provider link</dt>
              <dd>Not set (demo listing)</dd>
            </div>
          </dl>

          <h3>Eligibility note</h3>
          <p className="muted-text">{award.eligibilityNote}</p>

          <h3>Deadline note</h3>
          <p className="muted-text">{award.deadlineNote}</p>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              Funding guidance
            </p>
            <h3>Planning your study budget?</h3>
            <p>
              Discuss confirmed funding questions and budget planning steps with
              an advisor.
            </p>
            <div className="hero-actions">
              <Link
                className="button button-light"
                href={`/book-consultation?topic=${encodeURIComponent(
                  award.name
                )}`}
              >
                Ask about funding ↗
              </Link>
              <Link
                className="text-link"
                href="/resources/budget-planner-guide"
                style={{ color: "var(--lime)" }}
              >
                Read study budget guide →
              </Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Other demo awards</p>
            <h2>Keep exploring</h2>
          </div>
          <Link className="text-link" href="/scholarships">
            All demo scholarships →
          </Link>
        </div>
        <div className="card-grid card-grid--three">
          {related.map((item) => (
            <article className="content-card" key={item.slug}>
              <p className="eyebrow">
                {item.country === "Both" ? "India & Malaysia" : item.country}
              </p>
              <h3>
                <Link href={`/scholarships/${item.slug}`}>{item.name}</Link>
              </h3>
              <p className="card-meta">{item.demoValue}</p>
              <Link className="text-link" href={`/scholarships/${item.slug}`}>
                View details ↗
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
