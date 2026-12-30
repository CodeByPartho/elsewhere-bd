import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  getJourneyStep,
  getResource,
  getService,
  studentJourney,
} from "@/lib/content";

export function generateStaticParams() {
  return studentJourney.map((step) => ({ slug: step.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const step = getJourneyStep(params.slug);
  if (!step) return { title: "Stage not found" };
  return {
    title: `Stage ${step.number}: ${step.title}`,
    description: step.summary,
  };
}

export default function JourneyStagePage({
  params,
}: {
  params: { slug: string };
}) {
  const step = getJourneyStep(params.slug);
  if (!step) notFound();

  const currentIdx = studentJourney.findIndex((s) => s.slug === step.slug);
  const prevStep = currentIdx > 0 ? studentJourney[currentIdx - 1] : null;
  const nextStep =
    currentIdx < studentJourney.length - 1
      ? studentJourney[currentIdx + 1]
      : null;

  const linkedResources = step.relatedResources
    .map((slug) => getResource(slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const linkedServices = step.relatedServices
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Student journey", href: "/student-journey" },
          { label: `${step.number} · ${step.title}` },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">Student journey · Stage {step.number} of 06</p>
        <h1>{step.title}</h1>
        <p className="hero-intro">{step.summary}</p>
        <div className="hero-actions">
          <Link className="button button-dark" href={step.primaryTool.href}>
            {step.primaryTool.label} <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/book-consultation">
            Talk through this stage →
          </Link>
        </div>
      </section>

      <section className="detail-layout">
        <div>
          <article className="content-card">
            <p className="eyebrow">Recommended actions</p>
            <h2>What to focus on in Stage {step.number}</h2>
            <ul className="step-list">
              {step.actions.map((action, idx) => (
                <li key={action}>
                  <span className="step-num">0{idx + 1}</span>
                  <div>
                    <strong>{action}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          {linkedResources.length > 0 && (
            <section style={{ marginTop: "2rem" }}>
              <p className="eyebrow" style={{ color: "var(--blue)" }}>
                Helpful planning guides
              </p>
              <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)" }}>
                Resources for this stage
              </h2>
              <div className="card-grid">
                {linkedResources.map((res) => (
                  <article className="content-card" key={res.slug}>
                    <p className="eyebrow">
                      {res.category} · {res.readTime}
                    </p>
                    <h3>
                      <Link href={`/resources/${res.slug}`}>{res.title}</Link>
                    </h3>
                    <p className="muted-text">{res.summary}</p>
                    <Link className="text-link" href={`/resources/${res.slug}`}>
                      Read guide ↗
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}

          <nav className="stage-nav" aria-label="Journey stage navigation">
            {prevStep ? (
              <Link
                className="button button-outline"
                href={`/student-journey/${prevStep.slug}`}
              >
                ← Stage {prevStep.number}: {prevStep.title}
              </Link>
            ) : (
              <Link className="button button-outline" href="/student-journey">
                ← All stages
              </Link>
            )}
            {nextStep ? (
              <Link
                className="button button-dark"
                href={`/student-journey/${nextStep.slug}`}
              >
                Next · Stage {nextStep.number}: {nextStep.title} →
              </Link>
            ) : (
              <Link className="button button-dark" href="/book-consultation">
                Book a consultation ↗
              </Link>
            )}
          </nav>
        </div>

        <aside className="detail-sidebar">
          {linkedServices.length > 0 && (
            <div className="sidebar-card">
              <p className="eyebrow" style={{ color: "var(--blue)" }}>
                Related support
              </p>
              <h3>Services for Stage {step.number}</h3>
              {linkedServices.map((svc) => (
                <div key={svc.slug} style={{ marginBottom: "1rem" }}>
                  <strong>{svc.title}</strong>
                  <p className="muted-text" style={{ marginBottom: "0.4rem" }}>
                    {svc.summary}
                  </p>
                  <Link className="text-link" href={`/services/${svc.slug}`}>
                    Explore service ↗
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              All 6 stages
            </p>
            <div className="footer-col-links" style={{ marginTop: "0.8rem" }}>
              {studentJourney.map((item) => (
                <Link
                  key={item.slug}
                  href={`/student-journey/${item.slug}`}
                  style={{
                    color:
                      item.slug === step.slug
                        ? "var(--lime)"
                        : "var(--paper)",
                  }}
                >
                  {item.number} · {item.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
