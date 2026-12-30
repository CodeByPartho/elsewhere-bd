import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/Icons";
import {
  getJourneyStep,
  getResource,
  getService,
  studentJourney,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studentJourney.map((step) => ({ slug: step.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const step = getJourneyStep(slug);
  if (!step) return { title: "Stage not found" };
  return {
    title: `Stage ${step.number}: ${step.title}`,
    description: step.summary,
  };
}

export default async function JourneyStagePage({ params }: Props) {
  const { slug } = await params;
  const step = getJourneyStep(slug);
  if (!step) notFound();

  const currentIdx = studentJourney.findIndex((s) => s.slug === step.slug);
  const prevStep = currentIdx > 0 ? studentJourney[currentIdx - 1] : null;
  const nextStep =
    currentIdx < studentJourney.length - 1
      ? studentJourney[currentIdx + 1]
      : null;

  const linkedResources = step.relatedResources
    .map((s) => getResource(s))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const linkedServices = step.relatedServices
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Student Journey", href: "/student-journey" },
          { label: `${step.number} · ${step.title}` },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">Stage {step.number} of 06</p>
        <h1>{step.title}</h1>
        <p className="lead">{step.summary}</p>
        <div className="actions-row">
          <Link className="button button-dark" href={step.primaryTool.href}>
            {step.primaryTool.label} <ArrowUpRightIcon size={15} />
          </Link>
          <Link
            className="button button-outline"
            href={`/book-consultation?topic=${encodeURIComponent(
              `Stage ${step.number}: ${step.title}`
            )}`}
          >
            Get Advisor Support
          </Link>
        </div>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <p className="eyebrow">Action Checklist</p>
            <h2 style={{ fontSize: "1.4rem", margin: "0.35rem 0 0.5rem" }}>
              Core tasks for Stage {step.number}
            </h2>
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
            <section>
              <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                Recommended Reading
              </p>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
                Guides for this stage
              </h2>
              <div className="grid-2">
                {linkedResources.map((res) => (
                  <article
                    className="surface-card surface-card--interactive"
                    key={res.slug}
                  >
                    <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                      {res.category} · {res.readTime}
                    </p>
                    <h3 className="card-title">
                      <Link href={`/resources/${res.slug}`}>{res.title}</Link>
                    </h3>
                    <p className="card-desc">{res.summary}</p>
                    <div className="card-footer">
                      <Link
                        className="text-link"
                        href={`/resources/${res.slug}`}
                      >
                        Read guide <ArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <nav className="stage-nav" aria-label="Journey navigation">
            {prevStep ? (
              <Link
                className="button button-outline"
                href={`/student-journey/${prevStep.slug}`}
              >
                <ArrowLeftIcon size={15} /> Stage {prevStep.number}:{" "}
                {prevStep.title}
              </Link>
            ) : (
              <Link className="button button-outline" href="/student-journey">
                <ArrowLeftIcon size={15} /> All Stages
              </Link>
            )}
            {nextStep ? (
              <Link
                className="button button-dark"
                href={`/student-journey/${nextStep.slug}`}
              >
                Stage {nextStep.number}: {nextStep.title}{" "}
                <ArrowRightIcon size={15} />
              </Link>
            ) : (
              <Link className="button button-dark" href="/book-consultation">
                Book Consultation <ArrowUpRightIcon size={15} />
              </Link>
            )}
          </nav>
        </div>

        <aside className="detail-sidebar">
          {linkedServices.length > 0 && (
            <div className="surface-card">
              <p className="eyebrow">Matching Advisory Service</p>
              {linkedServices.map((svc) => (
                <div key={svc.slug} style={{ marginTop: "0.6rem" }}>
                  <h3 className="card-title" style={{ fontSize: "1.1rem" }}>
                    {svc.title}
                  </h3>
                  <p className="card-desc">{svc.summary}</p>
                  <Link className="text-link" href={`/services/${svc.slug}`}>
                    See service scope <ArrowUpRightIcon size={14} />
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="dark-panel" style={{ padding: "1.35rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              All 6 Stages
            </p>
            <div className="footer-col-links">
              {studentJourney.map((item) => (
                <Link
                  key={item.slug}
                  href={`/student-journey/${item.slug}`}
                  style={{
                    color:
                      item.slug === step.slug ? "var(--lime)" : "#f7f4ee",
                    fontWeight: item.slug === step.slug ? 700 : 500,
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
