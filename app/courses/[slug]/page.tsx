import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import Reveal from "@/components/Reveal";
import SaveButton from "@/components/SaveButton";
import {
  courses,
  formatTuition,
  getCourse,
  getCoursesForUniversity,
  getUniversity,
} from "@/lib/content";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const course = getCourse(params.slug);
  if (!course) return { title: "Course not found" };
  const uni = getUniversity(course.universitySlug);
  return {
    title: `${course.title}${uni ? ` at ${uni.name}` : ""}`,
    description: `${course.level} ${course.subject} demo listing in ${course.city}, ${course.country}.`,
  };
}

export default function CourseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  const university = getUniversity(course.universitySlug);
  const sameUniCourses = university
    ? getCoursesForUniversity(university.slug).filter(
        (c) => c.slug !== course.slug
      )
    : [];
  const similarCourses = courses.filter(
    (c) =>
      c.slug !== course.slug &&
      (c.subject === course.subject || c.country === course.country)
  ).slice(0, 3);

  const destinationSlug = course.country.toLowerCase();

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Courses", href: "/courses" },
          { label: course.title },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">
          Demo course · {course.country} · {course.city}
        </p>
        <h1>{course.title}</h1>
        <p className="hero-intro">{course.overview}</p>
        <div className="hero-actions">
          <SaveButton type="course" slug={course.slug} label={course.title} />
          <Link
            className="button button-dark"
            href={`/book-consultation?topic=${encodeURIComponent(
              `${course.title} (${course.country})`
            )}`}
          >
            Ask an advisor about this course <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/saved">
            Open Saved &amp; Compare →
          </Link>
        </div>
        <DemoNotice message="Demo listing: tuition, duration, and intakes are illustrative placeholders and must be confirmed against an official institution page." />
      </section>

      <section className="detail-layout">
        <div>
          <article className="content-card">
            <p className="eyebrow">Key details (demo)</p>
            <h2>Program snapshot</h2>
            <dl className="spec-list">
              <div>
                <dt>Subject area</dt>
                <dd>{course.subject}</dd>
              </div>
              <div>
                <dt>Study level</dt>
                <dd>{course.level}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  {course.city}, {course.country}
                </dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{course.duration}</dd>
              </div>
              <div>
                <dt>Sample intakes</dt>
                <dd>{course.intake.join(", ")}</dd>
              </div>
              <div>
                <dt>Demo tuition</dt>
                <dd>{formatTuition(course.demoTuition)}</dd>
              </div>
            </dl>
            <p className="muted-text">
              Before launching with verified data, populate official entry
              requirements, English proficiency rules, BDT conversion source
              date, and a direct link to the institution’s official program
              page.
            </p>
          </article>

          <div style={{ marginTop: "1.5rem" }}>
            <Reveal>
              <article className="content-card">
                <p className="eyebrow">What to check before applying</p>
                <h2>Verification checklist for students in Bangladesh</h2>
                <ul className="step-list">
                  <li>
                    <span className="step-num">01</span>
                    <div>
                      <strong>Confirm current entry criteria</strong>
                      <p className="muted-text" style={{ marginBottom: 0 }}>
                        Verify HSC / A-Level / bachelor’s grade equivalents and
                        English requirements on the official university website.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">02</span>
                    <div>
                      <strong>Confirm total tuition &amp; currency</strong>
                      <p className="muted-text" style={{ marginBottom: 0 }}>
                        Check annual tuition in {course.demoTuition.currency},
                        application fees, and living-cost estimates in{" "}
                        {course.city}.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">03</span>
                    <div>
                      <strong>Check intake closing dates</strong>
                      <p className="muted-text" style={{ marginBottom: 0 }}>
                        Work backward from target intakes (
                        {course.intake.join(" / ")}) to allow time for documents
                        and official student visa processing.
                      </p>
                    </div>
                  </li>
                </ul>
              </article>
            </Reveal>
          </div>
        </div>

        <aside className="detail-sidebar">
          {university && (
            <div className="sidebar-card">
              <p className="eyebrow">Offering institution (demo)</p>
              <h2>{university.name}</h2>
              <p className="muted-text">
                {university.city}, {university.country} · {university.type}
              </p>
              <p className="muted-text">{university.summary}</p>
              <div className="tag-row">
                {university.subjects.map((sub) => (
                  <span className="pill" key={sub}>
                    {sub}
                  </span>
                ))}
              </div>
              <div className="hero-actions">
                <Link
                  className="button button-dark"
                  href={`/universities/${university.slug}`}
                >
                  View institution <span aria-hidden="true">↗</span>
                </Link>
                <SaveButton
                  type="university"
                  slug={university.slug}
                  label={university.name}
                />
              </div>
            </div>
          )}

          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              Destination guide
            </p>
            <h3>Planning for {course.country}?</h3>
            <p>
              Explore courses, scholarships, and study-planning notes specific
              to {course.country}.
            </p>
            <div className="hero-actions">
              <Link
                className="button button-light"
                href={`/destinations/${destinationSlug}`}
              >
                Study in {course.country} ↗
              </Link>
              <Link
                className="text-link"
                href={`/scholarships?country=${encodeURIComponent(
                  course.country
                )}`}
                style={{ color: "var(--lime)" }}
              >
                {course.country} demo scholarships →
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {(sameUniCourses.length > 0 || similarCourses.length > 0) && (
        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Keep comparing</p>
              <h2>
                {sameUniCourses.length > 0
                  ? `More demo courses at ${university?.name}`
                  : "Related demo courses"}
              </h2>
            </div>
            <Link className="text-link" href="/courses">
              All demo courses →
            </Link>
          </div>
          <div className="card-grid card-grid--three">
            {(sameUniCourses.length > 0 ? sameUniCourses : similarCourses).map(
              (item) => (
                <article className="course-card" key={item.slug}>
                  <p className="eyebrow">
                    {item.country} · {item.city}
                  </p>
                  <h3>
                    <Link href={`/courses/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="card-meta">
                    {item.level} · {item.duration}
                  </p>
                  <p className="card-meta">{formatTuition(item.demoTuition)}</p>
                  <Link className="text-link" href={`/courses/${item.slug}`}>
                    Explore course ↗
                  </Link>
                </article>
              )
            )}
          </div>
        </section>
      )}
    </main>
  );
}
