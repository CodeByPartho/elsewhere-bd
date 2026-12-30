import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SaveButton from "@/components/SaveButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalculatorIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/components/Icons";
import {
  courses,
  destinations,
  formatCourseTuition,
  getDestination,
  getUniversity,
  scholarships,
  universities,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestination(slug);
  if (!dest) return { title: "Destination not found" };
  return {
    title: `${dest.name} from Bangladesh — 50 Verified Universities`,
    description: dest.intro,
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const dest = getDestination(slug);
  if (!dest) notFound();

  const destUnis = universities.filter((u) => u.country === dest.country);
  const destCourses = courses.filter((c) => c.country === dest.country);
  const destScholarships = scholarships.filter(
    (s) => s.country === dest.country
  );
  const otherDest = destinations.find((d) => d.slug !== dest.slug);

  return (
    <main className="wrap">
      <Breadcrumbs
        items={[
          { label: "Destinations", href: "/destinations" },
          { label: dest.name },
        ]}
      />

      <div className="destination-banner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dest.image} alt={dest.imageAlt} />
        <div className="destination-banner__caption">
          <p className="eyebrow">
            Destination Guide · {destUnis.length} Verified Universities
          </p>
          <h1>{dest.name}</h1>
          <p>{dest.intro}</p>
        </div>
      </div>

      <section className="detail-layout">
        <div className="detail-main">
          <article className="surface-card">
            <p className="eyebrow">Key Facts for Bangladeshi Applicants</p>
            <dl className="spec-grid">
              <div>
                <dt>Main Intakes</dt>
                <dd>{dest.mainIntakes}</dd>
              </div>
              <div>
                <dt>Monthly Living Estimate</dt>
                <dd>{dest.livingEstimate}</dd>
              </div>
              <div>
                <dt>Student Visa Process</dt>
                <dd>{dest.visaRoute}</dd>
              </div>
              <div>
                <dt>Verified Institutions</dt>
                <dd>{destUnis.length} accredited universities</dd>
              </div>
            </dl>

            <ul className="step-list">
              {dest.highlights.map((h, i) => (
                <li key={h}>
                  <span className="step-num">0{i + 1}</span>
                  <div>{h}</div>
                </li>
              ))}
            </ul>

            <p className="eyebrow" style={{ marginTop: "1.2rem" }}>
              Popular Subjects in {dest.country}
            </p>
            <div className="tag-row">
              {dest.popularSubjects.map((sub) => (
                <Link
                  key={sub}
                  className="pill pill--link"
                  href={`/courses?country=${dest.country}&subject=${encodeURIComponent(
                    sub
                  )}`}
                >
                  {sub} <ArrowUpRightIcon size={12} />
                </Link>
              ))}
            </div>
          </article>

          <section>
            <div className="section-head" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Featured Institutions</p>
                <h2 style={{ fontSize: "1.65rem" }}>
                  Top {dest.country} universities (showing 6 of {destUnis.length})
                </h2>
              </div>
              <Link
                className="text-link"
                href={`/universities?country=${dest.country}`}
              >
                Browse all {destUnis.length} <ArrowRightIcon size={14} />
              </Link>
            </div>
            <div className="grid-2">
              {destUnis.slice(0, 6).map((uni) => (
                <article
                  className="surface-card surface-card--interactive"
                  key={uni.slug}
                >
                  <div className="card-top">
                    <span className="pill">{uni.type}</span>
                    <SaveButton
                      type="university"
                      slug={uni.slug}
                      label={uni.name}
                    />
                  </div>
                  <h3 className="card-title">
                    <Link href={`/universities/${uni.slug}`}>{uni.name}</Link>
                  </h3>
                  <p className="card-sub">
                    <MapPinIcon size={13} /> {uni.city}, {uni.state}
                  </p>
                  <p className="card-desc">{uni.summary}</p>
                  <div className="card-footer">
                    <Link
                      className="text-link"
                      href={`/universities/${uni.slug}`}
                    >
                      Profile <ArrowUpRightIcon size={14} />
                    </Link>
                    <a
                      className="text-link"
                      href={uni.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                    >
                      Official site <ExternalLinkIcon size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <div className="section-head" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Featured Programs</p>
                <h2 style={{ fontSize: "1.65rem" }}>
                  Popular {dest.country} courses ({destCourses.length} indexed)
                </h2>
              </div>
              <Link
                className="text-link"
                href={`/courses?country=${dest.country}`}
              >
                Filter all {destCourses.length} <ArrowRightIcon size={14} />
              </Link>
            </div>
            <div className="grid-2">
              {destCourses.slice(0, 6).map((course) => {
                const uni = getUniversity(course.universitySlug);
                return (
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
                    <p className="card-sub">
                      {uni?.shortName} · {course.city}
                    </p>
                    <p className="card-desc" style={{ marginBottom: "0.6rem" }}>
                      {course.duration} ·{" "}
                      {formatCourseTuition(course.annualTuition, "bdt")} (
                      {formatCourseTuition(course.annualTuition, "local")})
                    </p>
                    <div className="card-footer">
                      <Link
                        className="text-link"
                        href={`/courses/${course.slug}`}
                      >
                        Program details <ArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="dark-panel" style={{ padding: "1.45rem" }}>
            <p className="eyebrow">Advisory Planning</p>
            <h3 style={{ fontSize: "1.25rem", margin: "0.45rem 0 0.5rem" }}>
              Applying to {dest.country} from Dhaka?
            </h3>
            <p style={{ fontSize: "0.86rem", marginBottom: "1rem" }}>
              {dest.planningNote}
            </p>
            <div className="actions-row" style={{ marginTop: 0 }}>
              <Link
                className="button button-light button-sm"
                href={`/book-consultation?topic=${encodeURIComponent(dest.name)}`}
              >
                Book Consultation <ArrowUpRightIcon size={14} />
              </Link>
              <Link
                className="text-link"
                href="/tools/budget-calculator"
                style={{ color: "var(--lime)", fontSize: "0.82rem" }}
              >
                <CalculatorIcon size={14} /> BDT Cost Calculator
              </Link>
            </div>
          </div>

          <div className="surface-card">
            <p className="eyebrow">
              {dest.country} Scholarships ({destScholarships.length})
            </p>
            <h3 style={{ fontSize: "1.1rem", margin: "0.35rem 0 0.7rem" }}>
              Verified funding schemes
            </h3>
            <div className="footer-col-links" style={{ marginBottom: "0.85rem" }}>
              {destScholarships.map((s) => (
                <Link key={s.slug} href={`/scholarships/${s.slug}`}>
                  {s.name}
                </Link>
              ))}
            </div>
            <Link
              className="text-link"
              href={`/scholarships?country=${dest.country}`}
            >
              All {dest.country} awards →
            </Link>
          </div>

          {otherDest && (
            <div className="surface-card">
              <p className="eyebrow">Alternative Corridor</p>
              <h3 style={{ fontSize: "1.1rem", margin: "0.35rem 0 0.4rem" }}>
                {otherDest.name}
              </h3>
              <p className="card-desc">{otherDest.tagline}</p>
              <Link
                className="text-link"
                href={`/destinations/${otherDest.slug}`}
              >
                Explore {otherDest.country} <ArrowUpRightIcon size={14} />
              </Link>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}
