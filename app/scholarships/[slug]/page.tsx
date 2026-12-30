import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { getScholarship, scholarships } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return scholarships.map((award) => ({ slug: award.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const award = getScholarship(slug);
  if (!award) return { title: "Scholarship not found" };
  return {
    title: award.name,
    description: `${award.provider} — ${award.coverage}. ${award.summary}`,
  };
}

export default async function ScholarshipDetailPage({ params }: Props) {
  const { slug } = await params;
  const award = getScholarship(slug);
  if (!award) notFound();

  const related = scholarships
    .filter((s) => s.slug !== award.slug && s.country === award.country)
    .slice(0, 3);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Scholarships", href: "/scholarships" },
          { label: award.name },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">
          {award.category} · {award.country}
        </p>
        <h1>{award.name}</h1>
        <p className="lead">{award.summary}</p>
        <div className="actions-row">
          <a
            className="button button-dark"
            href={award.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Official Portal <ExternalLinkIcon size={15} />
          </a>
          <Link
            className="button button-outline"
            href={`/book-consultation?topic=${encodeURIComponent(award.name)}`}
          >
            Check My Eligibility <ArrowUpRightIcon size={15} />
          </Link>
        </div>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <div className="card-top">
              <p className="eyebrow">Award Summary</p>
              <span className="pill pill--lime">
                <ShieldCheckIcon size={13} /> Verified {award.lastVerified}
              </span>
            </div>

            <dl className="spec-grid">
              <div>
                <dt>Awarding Body</dt>
                <dd>{award.provider}</dd>
              </div>
              <div>
                <dt>Destination</dt>
                <dd>{award.country}</dd>
              </div>
              <div>
                <dt>Eligible Study Levels</dt>
                <dd>{award.levels.join(", ")}</dd>
              </div>
              <div>
                <dt>Typical Application Window</dt>
                <dd>{award.typicalWindow}</dd>
              </div>
            </dl>

            <h2 style={{ fontSize: "1.25rem", margin: "0.5rem 0 0.35rem" }}>
              Funding Coverage
            </h2>
            <p className="muted-text">{award.coverage}</p>

            <h2 style={{ fontSize: "1.25rem", margin: "1rem 0 0.35rem" }}>
              Key Eligibility Requirements
            </h2>
            <ul className="step-list">
              {award.eligibility.map((item, idx) => (
                <li key={item}>
                  <span className="step-num">0{idx + 1}</span>
                  <div>{item}</div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="detail-sidebar">
          <div className="dark-panel" style={{ padding: "1.45rem" }}>
            <p className="eyebrow">Scholarship Advisory</p>
            <h3 style={{ fontSize: "1.25rem", margin: "0.45rem 0 0.5rem" }}>
              Prepare your application before portals open.
            </h3>
            <p style={{ fontSize: "0.86rem", marginBottom: "1rem" }}>
              Government schemes close quickly. Confirm exact dates and active
              rules on the official provider link before submitting.
            </p>
            <div className="actions-row" style={{ marginTop: 0 }}>
              <Link
                className="button button-light button-sm"
                href={`/book-consultation?topic=${encodeURIComponent(award.name)}`}
              >
                Book Strategy Call <ArrowUpRightIcon size={14} />
              </Link>
              <Link
                className="text-link"
                href="/tools/budget-calculator"
                style={{ color: "var(--lime)", fontSize: "0.82rem" }}
              >
                Calculate Net Budget →
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">More Funding in {award.country}</p>
              <h2>Related scholarships</h2>
            </div>
            <Link className="text-link" href="/scholarships">
              All {scholarships.length} awards →
            </Link>
          </div>
          <div className="grid-3">
            {related.map((item) => (
              <article
                className="surface-card surface-card--interactive"
                key={item.slug}
              >
                <span className="pill pill--lime" style={{ width: "fit-content", marginBottom: "0.5rem" }}>
                  {item.category}
                </span>
                <h3 className="card-title">
                  <Link href={`/scholarships/${item.slug}`}>{item.name}</Link>
                </h3>
                <p className="card-desc">{item.coverage}</p>
                <div className="card-footer">
                  <Link
                    className="text-link"
                    href={`/scholarships/${item.slug}`}
                  >
                    View award <ArrowUpRightIcon size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
