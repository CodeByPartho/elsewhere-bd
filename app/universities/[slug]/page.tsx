import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SaveButton from "@/components/SaveButton";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import {
  formatCourseTuition,
  getCoursesForUniversity,
  getUniversity,
  scholarships,
  universities,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return universities.map((uni) => ({ slug: uni.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const uni = getUniversity(slug);
  if (!uni) return { title: "University not found" };
  return {
    title: `${uni.name} (${uni.city}, ${uni.country})`,
    description: `${uni.name} — ${uni.type} university in ${uni.city}, ${uni.country}. ${uni.summary}`,
  };
}

export default async function UniversityProfilePage({ params }: Props) {
  const { slug } = await params;
  const uni = getUniversity(slug);
  if (!uni) notFound();

  const relatedCourses = getCoursesForUniversity(uni.slug);
  const countryScholarships = scholarships
    .filter((s) => s.country === uni.country)
    .slice(0, 4);
  const nearbyUnis = universities
    .filter(
      (u) =>
        u.slug !== uni.slug &&
        u.country === uni.country &&
        (u.city === uni.city || u.type === uni.type)
    )
    .slice(0, 3);
  const destinationSlug = uni.country.toLowerCase();

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Universities", href: "/universities" },
          { label: uni.country, href: `/universities?country=${uni.country}` },
          { label: uni.shortName },
        ]}
      />

      <header className="page-header">
        <p className="eyebrow">
          {uni.type} · {uni.country} · Est. {uni.established}
        </p>
        <h1>{uni.name}</h1>
        <p className="lead">{uni.summary}</p>
        <div className="actions-row">
          <SaveButton type="university" slug={uni.slug} label={uni.name} />
          <a
            className="button button-dark"
            href={uni.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official University Website <ExternalLinkIcon size={15} />
          </a>
          <Link
            className="button button-outline"
            href={`/book-consultation?topic=${encodeURIComponent(uni.name)}`}
          >
            Check Admission Eligibility <ArrowUpRightIcon size={15} />
          </Link>
        </div>
      </header>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <div className="card-top">
              <p className="eyebrow">Verified Institutional Snapshot</p>
              <span className="pill pill--lime">
                <ShieldCheckIcon size={13} /> Checked {uni.lastVerified}
              </span>
            </div>
            <dl className="spec-grid">
              <div>
                <dt>Location</dt>
                <dd>
                  {uni.city}, {uni.state}, {uni.country}
                </dd>
              </div>
              <div>
                <dt>Institution Type</dt>
                <dd>{uni.type}</dd>
              </div>
              <div>
                <dt>Accreditation</dt>
                <dd>{uni.accreditation}</dd>
              </div>
              <div>
                <dt>Founded</dt>
                <dd>{uni.established}</dd>
              </div>
              <div>
                <dt>Study Levels</dt>
                <dd>{uni.levels.join(", ")}</dd>
              </div>
              <div>
                <dt>Indicative International Band</dt>
                <dd>{uni.tuitionBand}</dd>
              </div>
            </dl>

            <p className="eyebrow" style={{ marginTop: "0.4rem" }}>
              Core Faculties &amp; Subjects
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
                  {sub} <ArrowUpRightIcon size={12} />
                </Link>
              ))}
            </div>
          </article>

          <section>
            <div className="section-head" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Indexed Programs</p>
                <h2 style={{ fontSize: "1.6rem" }}>
                  Courses at {uni.shortName} ({relatedCourses.length})
                </h2>
              </div>
              <a
                className="text-link"
                href={uni.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Full catalogue on official site <ExternalLinkIcon size={14} />
              </a>
            </div>

            {relatedCourses.length === 0 ? (
              <div className="surface-card">
                <p className="card-desc" style={{ marginBottom: "0.9rem" }}>
                  This institution is verified in our {uni.country} directory.
                  Visit the official {uni.shortName} website for its complete
                  course catalogue, or ask an advisor to confirm current{" "}
                  {uni.subjects.slice(0, 3).join(", ")} intake fees for
                  Bangladeshi applicants.
                </p>
                <div className="actions-row" style={{ marginTop: 0 }}>
                  <a
                    className="button button-dark button-sm"
                    href={uni.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Browse Official Programs <ExternalLinkIcon size={14} />
                  </a>
                  <Link
                    className="button button-outline button-sm"
                    href={`/book-consultation?topic=${encodeURIComponent(
                      `Program enquiry for ${uni.name}`
                    )}`}
                  >
                    Request Program Fee Sheet
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid-2">
                {relatedCourses.map((course) => (
                  <article
                    className="surface-card surface-card--interactive"
                    key={course.slug}
                  >
                    <div className="card-top">
                      <span className="pill pill--accent">{course.level}</span>
                      <SaveButton
                        type="course"
                        slug={course.slug}
                        label={course.title}
                      />
                    </div>
                    <h3 className="card-title">
                      <Link href={`/courses/${course.slug}`}>
                        {course.title}
                      </Link>
                    </h3>
                    <dl className="spec-grid">
                      <div>
                        <dt>Duration</dt>
                        <dd>{course.duration}</dd>
                      </div>
                      <div>
                        <dt>Approx. BDT</dt>
                        <dd>
                          {formatCourseTuition(course.annualTuition, "bdt")}
                        </dd>
                      </div>
                    </dl>
                    <div className="card-footer">
                      <Link
                        className="text-link"
                        href={`/courses/${course.slug}`}
                      >
                        Program details <ArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="dark-panel" style={{ padding: "1.45rem" }}>
            <p className="eyebrow">Applying from Bangladesh</p>
            <h3 style={{ fontSize: "1.25rem", margin: "0.45rem 0 0.5rem" }}>
              Need a profile check for {uni.shortName}?
            </h3>
            <p style={{ fontSize: "0.86rem", marginBottom: "1rem" }}>
              Our Dhaka advisors check HSC/A-Level equivalency, scholarship
              eligibility, and{" "}
              {uni.country === "Malaysia"
                ? "EMGS Student Pass timelines"
                : "IVAC Student Visa documents"}
              .
            </p>
            <div className="actions-row" style={{ marginTop: 0 }}>
              <Link
                className="button button-light button-sm"
                href={`/book-consultation?topic=${encodeURIComponent(uni.name)}`}
              >
                Book Free Review <ArrowUpRightIcon size={14} />
              </Link>
              <Link
                className="text-link"
                href={`/destinations/${destinationSlug}`}
                style={{ color: "var(--lime)", fontSize: "0.82rem" }}
              >
                Study in {uni.country} →
              </Link>
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">Relevant Funding ({uni.country})</p>
            <h3 style={{ fontSize: "1.1rem", margin: "0.35rem 0 0.7rem" }}>
              Scholarships to explore
            </h3>
            <div className="footer-col-links">
              {countryScholarships.map((s) => (
                <Link key={s.slug} href={`/scholarships/${s.slug}`}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {nearbyUnis.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Similar Institutions</p>
              <h2>Other verified {uni.country} universities</h2>
            </div>
            <Link
              className="text-link"
              href={`/universities?country=${uni.country}`}
            >
              All 50 {uni.country} universities →
            </Link>
          </div>
          <div className="grid-3">
            {nearbyUnis.map((other) => (
              <article
                className="surface-card surface-card--interactive"
                key={other.slug}
              >
                <p className="card-sub" style={{ marginBottom: "0.35rem" }}>
                  <MapPinIcon size={13} /> {other.city}, {other.country}
                </p>
                <h3 className="card-title">
                  <Link href={`/universities/${other.slug}`}>{other.name}</Link>
                </h3>
                <p className="card-desc">{other.summary}</p>
                <div className="card-footer">
                  <Link
                    className="text-link"
                    href={`/universities/${other.slug}`}
                  >
                    View profile <ArrowUpRightIcon size={14} />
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
