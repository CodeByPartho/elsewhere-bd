import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getService, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((svc) => ({ slug: svc.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const svc = getService(params.slug);
  if (!svc) return { title: "Service not found" };
  return {
    title: svc.title,
    description: svc.summary,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const svc = getService(params.slug);
  if (!svc) notFound();

  const otherServices = services.filter((s) => s.slug !== svc.slug);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services" },
          { label: svc.title },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">Student service</p>
        <h1>{svc.title}</h1>
        <p className="hero-intro">{svc.summary}</p>
        <div className="hero-actions">
          <Link
            className="button button-dark"
            href={`/book-consultation?topic=${encodeURIComponent(svc.title)}`}
          >
            Book a consultation <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/student-journey">
            See where this fits in your journey →
          </Link>
        </div>
      </section>

      <section className="detail-layout">
        <article className="content-card">
          <p className="eyebrow">What to expect</p>
          <h2>How this support is organized</h2>
          <ul className="step-list">
            {svc.steps.map((step, idx) => (
              <li key={step}>
                <span className="step-num">0{idx + 1}</span>
                <div>
                  <strong>{step}</strong>
                </div>
              </li>
            ))}
          </ul>
          <p className="muted-text">
            Customize this page before launch with your real consultation
            format, turnaround expectations, fee transparency (if any), and
            clear guidance on official student responsibilities.
          </p>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Other support areas
            </p>
            <h3>Explore all services</h3>
            <div className="footer-col-links">
              {otherServices.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`}>
                  {item.title} ↗
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
