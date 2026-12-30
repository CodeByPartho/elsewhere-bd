import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import SaveButton from "@/components/SaveButton";
import {
  formatTuition,
  getCoursesForUniversity,
  getUniversity,
  universities,
} from "@/lib/content";

export function generateStaticParams() {
  return universities.map((uni) => ({ slug: uni.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const uni = getUniversity(params.slug);
  if (!uni) return { title: "University not found" };
  return {
    title: uni.name,
    description: `${uni.name} (${uni.city}, ${uni.country}) — illustrative demo profile.`,
  };
}

export default function UniversityProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const uni = getUniversity(params.slug);
  if (!uni) notFound();

  const relatedCourses = getCoursesForUniversity(uni.slug);
  const destinationSlug = uni.country.toLowerCase();

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Universities", href: "/universities" },
          { label: uni.name },
        ]}
      />

      <section className="page-hero">
        <p className="eyebrow">
          {uni.type} · {uni.country} · {uni.city}
        </p>
        <h1>{uni.name}</h1>
        <p className="hero-intro">{uni.summary}</p>
        <div className="hero-actions">
          <SaveButton type="university" slug={uni.slug} label={uni.name} />
          <Link
            className="button button-dark"
            href={`/book-consultation?topic=${encodeURIComponent(uni.name)}`}
          >
            Ask about this institution <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href={`/destinations/${destinationSlug}`}>
            Explore {uni.country} guide →
          </Link>
        </div>
        <DemoNotice message="Demo university profile: no real affiliation or admission pathway is implied. Populate officialUrl only after verifying the institution." />
      </section>

      <section className="detail-layout">
        <div>
          <article className="content-card">
            <p className="eyebrow">Institution overview (demo)</p>
            <h2>Profile snapshot</h2>
            <dl className="spec-list">
              <div>
                <dt>Country</dt>
                <dd>{uni.country}</dd>
              </div>
              <div>
                <dt>City</dt>
                <dd>{uni.city}</dd>
              </div>
              <div>
                <dt>Institution type</dt>
                <dd>{uni.type}</dd>
              </div>
              <div>
                <dt>Study levels</dt>
                <dd>{uni.levels.join(", ")}</dd>
              </div>
              <div>
                <dt>Official website</dt>
                <dd>Not set (demo listing)</dd>
              </div>
              <div>
                <dt>Demo courses listed</dt>
                <dd>{relatedCourses.length}</dd>
              </div>
            </dl>
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Sample subject areas
            </p>
            <div className="tag-row">
              {uni.subjects.map((sub) => (
                <Link
                  key={sub}
                  className="pill pill--link"
                  href={`/courses?country=${encodeURIComponent(
                    uni.country
                  )}&subject=${encodeURIComponent(sub)}`}
                >
                  {sub} ↗
                </Link>
              ))}
            </div>
          </article>

          <section style={{ marginTop: "2rem" }}>
            <div className="section-heading" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Linked programs</p>
                <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
                  Related demo courses ({relatedCourses.length})
                </h2>
              </div>
              <Link
                className="text-link"
                href={`/courses?country=${encodeURIComponent(uni.country)}`}
              >
                All {uni.country} courses →
              </Link>
            </div>

            {relatedCourses.length === 0 ? (
              <div className="empty-state">
                <h3>No demo courses linked yet.</h3>
                <p>Add courses with universitySlug=&quot;{uni.slug}&quot; in lib/content.ts.</p>
              </div>
            ) : (
              <div className="course-grid">
                {relatedCourses.map((course) => (
                  <article className="course-card" key={course.slug}>
                    <div className="card-top-row">
                      <p className="eyebrow">{course.subject}</p>
                      <SaveButton
                        type="course"
                        slug={course.slug}
                        label={course.title}
                      />
                    </div>
                    <h3>
                      <Link href={`/courses/${course.slug}`}>
                        {course.title}
                      </Link>
                    </h3>
                    <p className="card-meta">
                      {course.level} · {course.duration}
                    </p>
                    <p className="card-meta">
                      Demo tuition: {formatTuition(course.demoTuition)}
                    </p>
                    <p className="course-card__intakes">
                      Intakes: {course.intake.join(", ")}
                    </p>
                    <Link
                      className="text-link"
                      href={`/courses/${course.slug}`}
                    >
                      Explore course ↗
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              Build your shortlist
            </p>
            <h3>Need help comparing institutions?</h3>
            <p>
              Save universities and courses to review them side-by-side before
              booking a free planning session.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="/saved">
                Open Saved &amp; Compare ↗
              </Link>
              <Link
                className="text-link"
                href="/resources/university-research-guide"
                style={{ color: "var(--lime)" }}
              >
                University research guide →
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
