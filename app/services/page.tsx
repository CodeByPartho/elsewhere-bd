import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon } from "@/components/Icons";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Advisory Services — Elsewhere Bangladesh",
  description:
    "Profile evaluation, course shortlisting, portal applications, scholarship strategy, IVAC/EMGS visa guidance, and pre-departure preparation.",
};

export default function ServicesPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Advisory Services" }]} />

      <header className="page-header">
        <p className="eyebrow">How We Support Students</p>
        <h1>
          Structured guidance at every <em>decision point.</em>
        </h1>
        <p className="lead">
          Transparent advisory support for Bangladeshi students applying to
          verified Indian and Malaysian universities—covering academic
          shortlisting, scholarships, visa filings, and arrival readiness.
        </p>
      </header>

      <div className="grid-2">
        {services.map((svc, idx) => (
          <article
            className="surface-card surface-card--interactive"
            key={svc.slug}
          >
            <p className="eyebrow" style={{ marginBottom: "0.45rem" }}>
              0{idx + 1} · Advisory Scope
            </p>
            <h2 className="card-title" style={{ fontSize: "1.35rem" }}>
              <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
            </h2>
            <p className="card-desc">{svc.summary}</p>
            <div className="tag-row" style={{ marginTop: 0 }}>
              {svc.steps.map((st) => (
                <span className="pill" key={st}>
                  {st}
                </span>
              ))}
            </div>
            <div className="card-footer">
              <Link className="text-link" href={`/services/${svc.slug}`}>
                View deliverables &amp; steps <ArrowUpRightIcon size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
