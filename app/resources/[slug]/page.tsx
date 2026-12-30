import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon, ExternalLinkIcon } from "@/components/Icons";
import { getResource, resources } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return resources.map((res) => ({ slug: res.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const res = getResource(slug);
  if (!res) return { title: "Guide not found" };
  return {
    title: res.title,
    description: res.summary,
  };
}

export default async function ResourceDetailPage({ params }: Props) {
  const { slug } = await params;
  const res = getResource(slug);
  if (!res) notFound();

  const related = resources
    .filter((r) => r.slug !== res.slug)
    .sort((a, b) =>
      a.category === res.category ? -1 : b.category === res.category ? 1 : 0
    )
    .slice(0, 4);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Guides & Checklists", href: "/resources" },
          { label: res.title },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">
          {res.category} · {res.readTime} read · Updated {res.updatedAt}
        </p>
        <h1>{res.title}</h1>
        <p className="lead">{res.summary}</p>
      </header>

      <section className="detail-layout">
        <article className="surface-card article-prose">
          {res.sections.map((section) => (
            <div className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {section.bullets && (
                <ul>
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {res.officialLinks && res.officialLinks.length > 0 && (
            <div
              style={{
                paddingTop: "1rem",
                borderTop: "1px solid var(--border)",
              }}
            >
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>
                Verified Official References
              </p>
              <div className="actions-row" style={{ marginTop: 0 }}>
                {res.officialLinks.map((lnk) => (
                  <a
                    key={lnk.url}
                    className="button button-outline button-sm"
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {lnk.label} <ExternalLinkIcon size={13} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>

        <aside className="detail-sidebar">
          <div className="dark-panel" style={{ padding: "1.4rem" }}>
            <p className="eyebrow">Need Personalized Answers?</p>
            <h3 style={{ fontSize: "1.2rem", margin: "0.45rem 0 0.5rem" }}>
              Walk through this checklist with an advisor.
            </h3>
            <p style={{ fontSize: "0.86rem", marginBottom: "1rem" }}>
              Book a free online or Banani office session to review your exact
              documents and timeline.
            </p>
            <Link
              className="button button-light button-sm"
              href={`/book-consultation?topic=${encodeURIComponent(res.title)}`}
            >
              Book Consultation <ArrowUpRightIcon size={14} />
            </Link>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Related Guides</p>
            <h3 style={{ fontSize: "1.1rem", margin: "0.35rem 0 0.7rem" }}>
              Continue reading
            </h3>
            <div className="footer-col-links">
              {related.map((item) => (
                <Link key={item.slug} href={`/resources/${item.slug}`}>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
