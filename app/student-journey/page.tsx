import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { studentJourney } from "@/lib/content";

export const metadata: Metadata = {
  title: "Student Journey",
  description:
    "Follow the six clear stages from exploring India and Malaysia through pre-departure preparation.",
};

export default function StudentJourneyPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Student journey" }]} />

      <section className="page-hero">
        <p className="eyebrow">Your study-abroad journey</p>
        <h1>
          A big plan, broken into <em>six clear steps.</em>
        </h1>
        <p className="hero-intro">
          Open any stage below to see specific action items, linked tools,
          planning resources, and support services for students in Bangladesh.
        </p>
      </section>

      <section className="section">
        <div className="card-grid">
          {studentJourney.map((step) => (
            <Reveal key={step.slug}>
              <article className="content-card">
                <p className="eyebrow" style={{ color: "var(--blue)" }}>
                  Stage {step.number}
                </p>
                <h2>
                  <Link href={`/student-journey/${step.slug}`}>
                    {step.title}
                  </Link>
                </h2>
                <p className="muted-text">{step.summary}</p>
                <div className="tag-row">
                  {step.actions.map((action) => (
                    <span className="pill" key={action}>
                      {action}
                    </span>
                  ))}
                </div>
                <Link
                  className="text-link"
                  href={`/student-journey/${step.slug}`}
                  style={{ marginTop: "auto" }}
                >
                  Open stage guide <span aria-hidden="true">↗</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
