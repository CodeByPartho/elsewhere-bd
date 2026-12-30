"use client";

import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import {
  formatTuition,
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
    ...universityItems.map((u) => u.name),
  ].join(", ");

  return (
    <main className="wrap" style={{ paddingBottom: "5rem" }}>
      <Breadcrumbs items={[{ label: "Saved & Compare" }]} />

      <section className="page-hero">
        <p className="eyebrow">Your shortlist</p>
        <h1>
          Saved items &amp; <em>comparison.</em>
        </h1>
        <p className="hero-intro">
          Items you save are stored locally in your browser so you can compare
          courses and universities side-by-side and bring your shortlist to a
          consultation.
        </p>
        <div className="hero-actions">
          {totalSaved > 0 && (
            <>
              <Link
                className="button button-dark"
                href={`/book-consultation?topic=${encodeURIComponent(
                  `My shortlist: ${shortlistSummary}`
                )}`}
              >
                Discuss shortlist with an advisor ↗
              </Link>
              <button
                type="button"
                className="button button-outline"
                onClick={clearAll}
              >
                Clear all saved ({totalSaved})
              </button>
            </>
          )}
        </div>
        <DemoNotice
          compact
          message="Prototype storage: shortlist is saved in localStorage on this browser. All compared figures are illustrative demo values."
        />
      </section>

      {totalSaved === 0 ? (
        <div className="empty-state">
          <h2>Your shortlist is empty.</h2>
          <p>
            Click &ldquo;Save&rdquo; on any course or university card to build a
            side-by-side comparison table here.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link className="button button-dark" href="/courses">
              Browse demo courses ↗
            </Link>
            <Link className="button button-outline" href="/universities">
              Browse demo universities
            </Link>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "3rem" }}>
          <section>
            <div className="results-bar">
              <h2 style={{ margin: 0, fontSize: "1.8rem" }}>
                Saved courses ({courseItems.length})
              </h2>
              <Link className="text-link" href="/courses">
                Add more courses →
              </Link>
            </div>

            {courseItems.length === 0 ? (
              <p className="muted-text">No courses saved yet.</p>
            ) : (
              <div className="table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      {courseItems.map((course) => (
                        <th key={course.slug}>
                          <Link
                            href={`/courses/${course.slug}`}
                            style={{ color: "var(--lime)" }}
                          >
                            {course.title} ↗
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Institution</th>
                      {courseItems.map((c) => {
                        const uni = getUniversity(c.universitySlug);
                        return (
                          <td key={c.slug}>
                            {uni ? (
                              <Link href={`/universities/${uni.slug}`}>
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
                      <th>Subject &amp; level</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>
                          {c.subject} · {c.level}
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
                      <th>Sample intakes</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>{c.intake.join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Demo tuition</th>
                      {courseItems.map((c) => (
                        <td key={c.slug}>{formatTuition(c.demoTuition)}</td>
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
                            Remove ✕
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section>
            <div className="results-bar">
              <h2 style={{ margin: 0, fontSize: "1.8rem" }}>
                Saved universities ({universityItems.length})
              </h2>
              <Link className="text-link" href="/universities">
                Add more universities →
              </Link>
            </div>

            {universityItems.length === 0 ? (
              <p className="muted-text">No universities saved yet.</p>
            ) : (
              <div className="table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      {universityItems.map((uni) => (
                        <th key={uni.slug}>
                          <Link
                            href={`/universities/${uni.slug}`}
                            style={{ color: "var(--lime)" }}
                          >
                            {uni.name} ↗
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
                      <th>Type</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.type}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Study levels</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.levels.join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Subjects</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>{u.subjects.join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <th>Demo courses</th>
                      {universityItems.map((u) => (
                        <td key={u.slug}>
                          {getCoursesForUniversity(u.slug).length} listed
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
                            Remove ✕
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
