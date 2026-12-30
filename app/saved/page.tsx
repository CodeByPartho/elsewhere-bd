"use client";

import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  PrinterIcon,
} from "@/components/Icons";
import {
  formatCourseTuition,
  getCourse,
  getCoursesForUniversity,
  getUniversity,
} from "@/lib/content";
import { useShortlist } from "@/lib/shortlist";

export default function SavedPage() {
  const { savedCourses, savedUniversities, toggleSave, clearAll, totalSaved } =
    useShortlist();

  const courseItems = savedCourses
    .map((slug) => getCourse(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const universityItems = savedUniversities
    .map((slug) => getUniversity(slug))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const shortlistSummary = [
    ...courseItems.map((c) => c.title),
    ...universityItems.map((u) => u.shortName),
  ].join(", ");

  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Saved & Compare" }]} />

      <header className="page-header">
        <p className="eyebrow">Personal Shortlist</p>
        <h1>
          Compare saved courses &amp; <em>universities.</em>
        </h1>
        <p className="lead">
          Your shortlist persists automatically in your browser. Print a clean
          comparison table for family discussions or send your selections
          directly into a consultation booking.
        </p>
        {totalSaved > 0 && (
          <div className="actions-row">
            <Link
              className="button button-dark"
              href={`/book-consultation?topic=${encodeURIComponent(
                `My shortlist: ${shortlistSummary}`
              )}`}
            >
              Review Shortlist with Advisor <ArrowUpRightIcon size={15} />
            </Link>
            <button
              type="button"
              className="button button-outline"
              onClick={() => window.print()}
            >
              <PrinterIcon size={15} /> Print / Save PDF
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={clearAll}
            >
              Clear all ({totalSaved})
            </button>
          </div>
        )}
      </header>

      {totalSaved === 0 ? (
        <div className="empty-state">
          <h2>Your shortlist is currently empty.</h2>
          <p>
            Click &ldquo;Save&rdquo; on any university or program card across
            the site to build a side-by-side comparison table here.
          </p>
          <div className="actions-row" style={{ justifyContent: "center" }}>
            <Link className="button button-dark" href="/universities">
              Browse 100 Universities <ArrowUpRightIcon size={15} />
            </Link>
            <Link className="button button-outline" href="/courses">
              Open Course Finder
            </Link>
          </div>
        </div>
      ) : (
        <div className="stack-sections">
          <section>
            <div className="results-toolbar">
              <h2 style={{ margin: 0, fontSize: "1.45rem" }}>
                Saved Courses ({courseItems.length})
              </h2>
              <Link className="text-link" href="/courses">
                Add more courses →
              </Link>
            </div>

            {courseItems.length === 0 ? (
              <p className="muted-text">No courses saved yet.</p>
            ) : (
              <>
                <p className="table-swipe-hint">
                  Swipe table horizontally to compare all columns →
                </p>
                <div className="table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Comparison Field</th>
                      {courseItems.map((course) => (
                        <th key={course.slug}>
                          <Link
                            href={`/courses/${course.slug}`}
                            style={{ color: "var(--lime)" }}
                          >
                            {course.title}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>University</th>
                      {courseItems.map((c) => {
                        const uni = getUniversity(c.universitySlug);
                        return (
                          <td key={c.slug}>
                            {uni ? (
                              <Link
                                href={`/universities/${uni.slug}`}
                                style={{ fontWeight: 600 }}
                              >
                                {uni.name}
                              </Link>
                            ) : (
                              "—"
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <th>Location</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>
                          {c.city}, {c.country}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Level &amp; Subject</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>
                          {c.level} · {c.subject}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Duration</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>{c.duration}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Approx. BDT Tuition</th>
                      {courseItems.map((c) => (
                        <td key={c.slug} className="tabular">
                          <strong>
                            {formatCourseTuition(c.annualTuition, "bdt")}
                          </strong>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Local Currency</th>
                      {courseItems.map((c) => (
                        <td key={c.slug} className="tabular">
                          {formatCourseTuition(c.annualTuition, "local")}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Intakes</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>{c.intake.join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Action</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>
                          <button
                            type="button"
                            className="chip"
                            onClick={() => toggleSave("course", c.slug)}
                          >
                            Remove
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              </>
            )}
          </section>

          <section>
            <div className="results-toolbar">
              <h2 style={{ margin: 0, fontSize: "1.45rem" }}>
                Saved Universities ({universityItems.length})
              </h2>
              <Link className="text-link" href="/universities">
                Browse 100 universities →
              </Link>
            </div>

            {universityItems.length === 0 ? (
              <p className="muted-text">No universities saved yet.</p>
            ) : (
              <>
                <p className="table-swipe-hint">
                  Swipe table horizontally to compare all columns →
                </p>
                <div className="table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Comparison Field</th>
                      {universityItems.map((uni) => (
                        <th key={uni.slug}>
                          <Link
                            href={`/universities/${uni.slug}`}
                            style={{ color: "var(--lime)" }}
                          >
                            {uni.name}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Location</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>
                          {u.city}, {u.country}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Type &amp; Founded</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>
                          {u.type} · Est. {u.established}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Accreditation</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.accreditation}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Indicative Fee Band</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.tuitionBand}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Core Subjects</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.subjects.join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Official Portal</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>
                          <a
                            className="text-link"
                            href={u.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Visit site <ExternalLinkIcon size={13} />
                          </a>
                          <div style={{ fontSize: "0.76rem", color: "var(--muted)", marginTop: "0.2rem" }}>
                            {getCoursesForUniversity(u.slug).length} indexed courses
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th>Action</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>
                          <button
                            type="button"
                            className="chip"
                            onClick={() => toggleSave("university", u.slug)}
                          >
                            Remove
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
