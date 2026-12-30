import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SaveButton from "@/components/SaveButton";
import {
  ArrowUpRightIcon,
  CalculatorIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/components/Icons";
import {
  courses,
  formatCourseTuition,
  getCourse,
  getCoursesForUniversity,
  getUniversity,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };
  const uni = getUniversity(course.universitySlug);
  return {
    title: `${course.title}${uni ? ` — ${uni.shortName}` : ""}`,
    description: `${course.credential} in ${course.subject} (${course.city}, ${course.country}). ${course.overview}`,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const university = getUniversity(course.universitySlug);
  const sameUniCourses = university
    ? getCoursesForUniversity(university.slug).filter(
        (c) => c.slug !== course.slug
      )
    : [];
  const related = (
    sameUniCourses.length > 0
      ? sameUniCourses
      : courses.filter(
          (c) =>
            c.slug !== course.slug &&
            (c.subject === course.subject || c.country === course.country)
        )
  ).slice(0, 3);

  const destinationSlug = course.country.toLowerCase();

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Course Finder", href: "/courses" },
          { label: course.title },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">
          {course.credential} · {course.level} · {course.country}
        </p>
        <h1>{course.title}</h1>
        <p className="lead">{course.overview}</p>
        <div className="actions-row">
          <SaveButton type="course" slug={course.slug} label={course.title} />
          <Link
            className="button button-dark"
            href={`/book-consultation?topic=${encodeURIComponent(
              `${course.title} at ${university?.name ?? course.country}`
            )}`}
          >
            Check Eligibility &amp; Apply <ArrowUpRightIcon size={15} />
          </Link>
          {university && (
            <a
              className="button button-outline"
              href={university.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Official University Website <ExternalLinkIcon size={14} />
            </a>
          )}
        </div>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <p className="eyebrow">Program Facts</p>
            <h2 style={{ margin: "0.35rem 0 0.7rem", fontSize: "1.45rem" }}>
              Academic &amp; Tuition Summary
            </h2>
            <dl className="spec-grid">
              <div>
                <dt>Subject Area</dt>
                <dd>{course.subject}</dd>
              </div>
              <div>
                <dt>Study Level</dt>
                <dd>{course.level}</dd>
              </div>
              <div>
                <dt>Campus City</dt>
                <dd>
                  {course.city}, {course.country}
                </dd>
              </div>
              <div>
                <dt>Standard Duration</dt>
                <dd>{course.duration}</dd>
              </div>
              <div>
                <dt>Indicative Local Tuition</dt>
                <dd>
                  {formatCourseTuition(course.annualTuition, "local")}{" "}
                  <span style={{ color: "var(--muted)", fontWeight: 400 }}>
                    ({course.annualTuition.note})
                  </span>
                </dd>
              </div>
              <div>
                <dt>Indicative BDT Equivalent</dt>
                <dd>{formatCourseTuition(course.annualTuition, "bdt")}</dd>
              </div>
              <div>
                <dt>Typical Intakes</dt>
                <dd>{course.intake.join(", ")}</dd>
              </div>
              <div>
                <dt>Last Checked</dt>
                <dd>{course.lastVerified}</dd>
              </div>
            </dl>

            <h3 style={{ fontSize: "1.05rem", margin: "0.5rem 0 0.35rem" }}>
              Entry Requirements Overview (Bangladesh Applicants)
            </h3>
            <p className="muted-text" style={{ marginBottom: 0 }}>
              {course.entrySummary} Exact cutoff scores and tuition fees are set
              by the university each intake—always confirm the active fee
              schedule on the official website before remitting funds.
            </p>
          </article>

          <article className="surface-card">
            <p className="eyebrow">Application Sequence</p>
            <h2 style={{ margin: "0.35rem 0 0.5rem", fontSize: "1.4rem" }}>
              Next steps from Bangladesh
            </h2>
            <ul className="step-list">
              <li>
                <span className="step-num">01</span>
                <div>
                  <strong>Verify HSC / A-Level / Bachelor&apos;s Equivalency</strong>
                  <p className="muted-text" style={{ marginBottom: 0, fontSize: "0.86rem" }}>
                    Confirm prerequisite subjects and English test exemptions
                    before submitting transcripts.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">02</span>
                <div>
                  <strong>Screen for Scholarships &amp; SAARC Concessions</strong>
                  <p className="muted-text" style={{ marginBottom: 0, fontSize: "0.86rem" }}>
                    Check{" "}
                    <Link
                      href={`/scholarships?country=${course.country}`}
                      style={{ color: "var(--accent)", fontWeight: 600 }}
                    >
                      {course.country} government &amp; institutional awards
                    </Link>{" "}
                    prior to portal closing dates.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">03</span>
                <div>
                  <strong>Prepare Student File &amp; Visa</strong>
                  <p className="muted-text" style={{ marginBottom: 0, fontSize: "0.86rem" }}>
                    Allow{" "}
                    {course.country === "Malaysia"
                      ? "8–12 weeks for EMGS eVAL and Single Entry Visa"
                      : "4–6 weeks for Indian S-Visa via IVAC Bangladesh"}{" "}
                    after receiving your official offer letter.
                  </p>
                </div>
              </li>
            </ul>
          </article>
        </div>

        <aside className="detail-sidebar">
          {university && (
            <div className="surface-card">
              <p className="eyebrow">Offering Institution</p>
              <h2 style={{ fontSize: "1.28rem", margin: "0.4rem 0 0.25rem" }}>
                <Link href={`/universities/${university.slug}`}>
                  {university.name}
                </Link>
              </h2>
              <p className="card-sub">
                <MapPinIcon size={14} /> {university.city}, {university.state} ·{" "}
                {university.type}
              </p>
              <p className="card-desc">{university.summary}</p>
              <div className="tag-row">
                <span className="pill">{university.accreditation}</span>
                <span className="pill">Est. {university.established}</span>
              </div>
              <div className="actions-row">
                <Link
                  className="button button-dark button-sm"
                  href={`/universities/${university.slug}`}
                >
                  University Profile <ArrowUpRightIcon size={14} />
                </Link>
                <SaveButton
                  type="university"
                  slug={university.slug}
                  label={university.name}
                />
              </div>
            </div>
          )}

          <div className="dark-panel" style={{ padding: "1.4rem" }}>
            <p className="eyebrow">Plan Your Total Cost</p>
            <h3 style={{ fontSize: "1.25rem", margin: "0.45rem 0 0.5rem" }}>
              Estimate {course.country} living + tuition in BDT
            </h3>
            <p style={{ fontSize: "0.86rem", marginBottom: "1rem" }}>
              Combine tuition, student housing, visa setup, and flights from
              Dhaka in our interactive budget calculator.
            </p>
            <div className="actions-row" style={{ marginTop: 0 }}>
              <Link
                className="button button-light button-sm"
                href="/tools/budget-calculator"
              >
                <CalculatorIcon size={14} /> Budget Calculator
              </Link>
              <Link
                className="text-link"
                href={`/destinations/${destinationSlug}`}
                style={{ color: "var(--lime)", fontSize: "0.82rem" }}
              >
                {course.country} Guide →
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Keep Comparing</p>
              <h2>
                {sameUniCourses.length > 0
                  ? `Other programs at ${university?.shortName}`
                  : `Related ${course.subject} & ${course.country} tracks`}
              </h2>
            </div>
            <Link className="text-link" href="/courses">
              All {courses.length} programs →
            </Link>
          </div>
          <div className="grid-3">
            {related.map((item) => (
              <article
                className="surface-card surface-card--interactive"
                key={item.slug}
              >
                <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                  {item.level} · {item.city}, {item.country}
                </p>
                <h3 className="card-title">
                  <Link href={`/courses/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="card-desc" style={{ marginBottom: "0.6rem" }}>
                  {item.duration} ·{" "}
                  {formatCourseTuition(item.annualTuition, "bdt")}
                </p>
                <div className="card-footer">
                  <Link className="text-link" href={`/courses/${item.slug}`}>
                    View program <ArrowUpRightIcon size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
