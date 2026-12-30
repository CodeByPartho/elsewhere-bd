import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon } from "@/components/Icons";
import { studentJourney } from "@/lib/content";

export const metadata: Metadata = {
  title: "6-Stage Study Abroad Application Roadmap",
  description:
    "Step-by-step guide for Bangladeshi students planning undergraduate or postgraduate study in India and Malaysia.",
};

export default function StudentJourneyPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Student Journey" }]} />

      <header className="page-header">
        <p className="eyebrow">6-Stage Roadmap</p>
        <h1>
          From early research to <em>campus arrival.</em>
        </h1>
        <p className="lead">
          Each stage breaks down what Bangladeshi students and families need to
          verify—linking directly to our university directory, BDT calculator,
          scholarship listings, and visa guides.
        </p>
      </header>

      <div className="grid-2">
        {studentJourney.map((step) => (
          <article
            className="surface-card surface-card--interactive"
            key={step.slug}
          >
            <p className="eyebrow" style={{ marginBottom: "0.45rem" }}>
              Stage {step.number} of 06
            </p>
            <h2 className="card-title" style={{ fontSize: "1.4rem" }}>
              <Link href={`/student-journey/${step.slug}`}>{step.title}</Link>
            </h2>
            <p className="card-desc">{step.summary}</p>
            <div className="tag-row" style={{ marginTop: 0 }}>
              {step.actions.map((a) => (
                <span className="pill" key={a}>
                  {a}
                </span>
              ))}
            </div>
            <div className="card-footer">
              <Link
                className="text-link"
                href={`/student-journey/${step.slug}`}
              >
                Open stage checklist <ArrowUpRightIcon size={14} />
              </Link>
              <Link
                className="text-link"
                href={step.primaryTool.href}
                style={{ color: "var(--muted)", fontSize: "0.8rem" }}
              >
                {step.primaryTool.label} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
