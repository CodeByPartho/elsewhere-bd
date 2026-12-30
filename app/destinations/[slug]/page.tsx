import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import Reveal from "@/components/Reveal";
import SaveButton from "@/components/SaveButton";
import {
  courses,
  destinations,
  formatTuition,
  getDestination,
  getUniversity,
  scholarships,
  universities,
} from "@/lib/content";

export function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const dest = getDestination(params.slug);
  if (!dest) return { title: "Destination not found" };
  return {
    title: dest.name,
    description: dest.intro,
  };
}

export default function DestinationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const dest = getDestination(params.slug);
  if (!dest) notFound();

  const destCourses = courses.filter((c) => c.country === dest.country);
  const destUnis = universities.filter((u) => u.country === dest.country);
  const destScholarships = scholarships.filter(
    (s) => s.country === dest.country || s.country === "Both"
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

      <section style={{ paddingTop: "1.4rem" }}>
        <div className="destination-banner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dest.image} alt={dest.imageAlt} />
          <div className="destination-banner__caption">
            <p className="eyebrow">Destination guide · {dest.code}</p>
            <h1>{dest.name}</h1>
            <p>{dest.intro}</p>
          </div>
        </div>
        <DemoNotice message={dest.costNote} />
      </section>

      <section className="detail-layout">
        <div>
          <article className="content-card">
            <p className="eyebrow">Why students explore {dest.country}</p>
            <h2>Key planning highlights</h2>
            <p className="muted-text">{dest.planningNote}</p>
            <ul className="step-list">
              {dest.highlights.map((item, i) => (
                <li key={item}>
                  <span className="step-num">0{i + 1}</span>
                  <div>
                    <strong>{item}</strong>
                  </div>
                </li>
              ))}
            </ul>

            <p className="eyebrow" style={{ color: "var(--blue)", marginTop: "1.2rem" }}>
              Browse popular demo subjects in {dest.country}
            </p>
            <div className="tag-row">
              {dest.popularSubjects.map((sub) => (
                <Link
                  key={sub}
                  className="pill pill--link"
                  href={`/courses?country=${encodeURIComponent(
                    dest.country
                  )}&subject=${encodeURIComponent(sub)}`}
                >
                  {sub} in {dest.country} ↗
                </Link>
              ))}
            </div>
          </article>

          <section style={{ marginTop: "2.2rem" }}>
            <div className="section-heading" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Demo courses</p>
                <h2 style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)" }}>
                  Courses in {dest.country} ({destCourses.length})
                </h2>
              </div>
              <Link
                className="text-link"
                href={`/courses?country=${encodeURIComponent(dest.country)}`}
              >
                Filter {dest.country} courses →
              </Link>
            </div>
            <div className="course-grid">
              {destCourses.map((course) => {
                const uni = getUniversity(course.universitySlug);
                return (
                  <Reveal key={course.slug}>
                    <article className="course-card">
                      <div className="card-top-row">
                        <p className="eyebrow">{course.city}</p>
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
                      <p className="card-subtitle">{uni?.name}</p>
                      <p className="card-meta">
                        {course.level} · {course.duration} ·{" "}
                        {formatTuition(course.demoTuition)}
                      </p>
                      <Link
                        className="text-link"
                        href={`/courses/${course.slug}`}
                      >
                        Explore course ↗
                      </Link>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section style={{ marginTop: "2.2rem" }}>
            <div className="section-heading" style={{ marginBottom: "1rem" }}>
              <div>
                <p className="eyebrow">Demo institutions</p>
                <h2 style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)" }}>
                  Universities in {dest.country} ({destUnis.length})
                </h2>
              </div>
              <Link
                className="text-link"
                href={`/universities?country=${encodeURIComponent(
                  dest.country
                )}`}
              >
                Open directory →
              </Link>
            </div>
            <div className="card-grid">
              {destUnis.map((uni) => (
                <article className="content-card" key={uni.slug}>
                  <div className="card-top-row">
                    <p className="eyebrow">{uni.city}</p>
                    <SaveButton
                      type="university"
                      slug={uni.slug}
                      label={uni.name}
                    />
                  </div>
                  <h3>
                    <Link href={`/universities/${uni.slug}`}>{uni.name}</Link>
                  </h3>
                  <p className="muted-text">{uni.summary}</p>
                  <Link
                    className="text-link"
                    href={`/universities/${uni.slug}`}
                  >
                    View institution ↗
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-card sidebar-card--dark">
            <p className="eyebrow" style={{ color: "var(--lime)" }}>
              Talk to an advisor
            </p>
            <h3>Planning for {dest.country} from Bangladesh?</h3>
            <p>
              Walk through course shortlists, timelines, and verified entry
              questions with our team.
            </p>
            <div className="hero-actions">
              <Link
                className="button button-light"
                href={`/book-consultation?topic=${encodeURIComponent(
                  dest.name
                )}`}
              >
                Book a consultation ↗
              </Link>
            </div>
          </div>

          <div className="sidebar-card">
            <p className="eyebrow" style={{ color: "var(--blue)" }}>
              Demo scholarships ({destScholarships.length})
            </p>
            <h3>Funding options to explore</h3>
            <div className="footer-col-links" style={{ marginBottom: "1rem" }}>
              {destScholarships.map((award) => (
                <Link key={award.slug} href={`/scholarships/${award.slug}`}>
                  {award.name} ↗
                </Link>
              ))}
            </div>
            <Link
              className="text-link"
              href={`/scholarships?country=${encodeURIComponent(dest.country)}`}
            >
              All {dest.country} scholarships →
            </Link>
          </div>

          {otherDest && (
            <div className="sidebar-card">
              <p className="eyebrow">Compare another destination</p>
              <h3>{otherDest.name}</h3>
              <p className="muted-text">{otherDest.intro}</p>
              <Link
                className="text-link"
                href={`/destinations/${otherDest.slug}`}
              >
                Explore {otherDest.country} ↗
              </Link>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}
