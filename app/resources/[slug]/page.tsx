import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import { getResource, resources } from "@/lib/content";

export function generateStaticParams() {
  return resources.map((res) => ({ slug: res.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const res = getResource(params.slug);
  if (!res) return { title: "Resource not found" };
  return {
    title: res.title,
    description: res.summary,
  };
}

export default function ResourceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = getResource(params.slug);
  if (!res) notFound();

  const related = resources
    .filter((r) => r.slug !== res.slug)
    .sort((a, b) =>
      a.category === res.category ? -1 : b.category === res.category ? 1 : 0
    )
    .slice(0, 3);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Resources", href: "/resources" },
          { label: res.title },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">
          {res.category} · {res.readTime} read
        </p>
        <h1>{res.title}</h1>
        <p className="hero-intro">{res.summary}</p>
        <DemoNotice
          compact
          message="Demo guide outline: replace with full verified editorial copy, review dates, and links to official government/university sources before launch."
        />
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">Guide sections</p>
          <h2>Step-by-step checklist</h2>
          <ul className="step-list">
            {res.sections.map((sectionTitle, idx) => (
              <li key={sectionTitle}>
                <span className="step-num">0{idx + 1}</span>
                <div>
                  <strong>{sectionTitle}</strong>
                  <p className="muted-text" style={{ marginBottom: 0 }}>
                    Use this section to document confirmed, dated guidance for{" "}
                    {sectionTitle.toLowerCase()}, linking directly to official
                    institutional or government pages where rules may change.
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <Link className="button button-dark" href="/courses">
              Open Course Finder ↗
            </Link>
            <Link className="button button-outline" href="/student-journey">
              View Student Journey
            </Link>
          </div>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Related guides
            </p>
            <h3>Keep reading</h3>
            <div className="footer-col-links">
              {related.map((item) => (
                <Link key={item.slug} href={`/resources/${item.slug}`}>
                  {item.title} ↗
                </Link>
              ))}
            </div>
          </div>

          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              Need personal guidance?
            </p>
            <h3>Bring your checklist to a consultation.</h3>
            <p>
              Talk through your questions with an advisor supporting students in
              Bangladesh.
            </p>
            <Link
              className="button button-light"
              href={`/book-consultation?topic=${encodeURIComponent(res.title)}`}
            >
              Book a consultation ↗
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
