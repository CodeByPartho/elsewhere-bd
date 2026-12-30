import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { getService, services } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) return { title: "Service not found" };
  return {
    title: svc.title,
    description: svc.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();

  const otherServices = services.filter((s) => s.slug !== svc.slug);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Advisory Services", href: "/services" },
          { label: svc.title },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">Advisory Service</p>
        <h1>{svc.title}</h1>
        <p className="lead">{svc.summary}</p>
        <div className="actions-row">
          <Link
            className="button button-dark"
            href={`/book-consultation?topic=${encodeURIComponent(svc.title)}`}
          >
            Request This Support <ArrowUpRightIcon size={15} />
          </Link>
          <Link className="button button-outline" href="/student-journey">
            View 6-Stage Roadmap
          </Link>
        </div>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <p className="eyebrow">What You Receive</p>
            <h2 style={{ fontSize: "1.4rem", margin: "0.35rem 0 0.7rem" }}>
              Key deliverables
            </h2>
            <ul className="step-list">
              {svc.deliverables.map((item) => (
                <li key={item}>
                  <span className="step-num">
                    <CheckIcon size={14} />
                  </span>
                  <div>{item}</div>
                </li>
              ))}
            </ul>
          </article>

          <article className="surface-card">
            <p className="eyebrow">Process</p>
            <h2 style={{ fontSize: "1.4rem", margin: "0.35rem 0 0.7rem" }}>
              How we work together
            </h2>
            <ul className="step-list">
              {svc.steps.map((step, i) => (
                <li key={step}>
                  <span className="step-num">0{i + 1}</span>
                  <div>{step}</div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="detail-sidebar">
          <div className="surface-card">
            <p className="eyebrow">All Advisory Services</p>
            <h3 style={{ fontSize: "1.1rem", margin: "0.35rem 0 0.7rem" }}>
              Explore related support
            </h3>
            <div className="footer-col-links">
              {otherServices.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`}>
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
