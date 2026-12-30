import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Student Services",
  description:
    "Study planning, course shortlisting, application support, document guidance, scholarship guidance, and pre-departure planning.",
};

export default function ServicesPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Services" }]} />

      <section className="page-hero">
        <p className="eyebrow">How we can help</p>
        <h1>
          Guidance that makes the process <em>clearer.</em>
        </h1>
        <p className="hero-intro">
          Explore the six support areas structured in this starter. Before
          launch, keep only the services your consultancy actively provides and
          state clearly what remains the student’s responsibility.
        </p>
      </section>

      <section className="section">
        <div className="card-grid">
          {services.map((svc, idx) => (
            <Reveal key={svc.slug}>
              <article className="content-card">
                <p className="eyebrow" style={{ color: "var(--blue)" }}>
                  0{idx + 1} · Support area
                </p>
                <h2>
                  <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                </h2>
                <p className="muted-text">{svc.summary}</p>
                <div className="tag-row">
                  {svc.steps.map((step) => (
                    <span className="pill" key={step}>
                      {step}
                    </span>
                  ))}
                </div>
                <Link
                  className="text-link"
                  href={`/services/${svc.slug}`}
                  style={{ marginTop: "auto" }}
                >
                  See how it works <span aria-hidden="true">↗</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
