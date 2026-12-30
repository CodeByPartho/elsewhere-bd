"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  courses,
  formatTuition,
  searchCourses,
  universities,
} from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";
import SaveButton from "@/components/SaveButton";

export default function CourseFinderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
  const subject = searchParams.get("subject") ?? "";
  const level = searchParams.get("level") ?? "";
  const intake = searchParams.get("intake") ?? "";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function resetFilters() {
    router.replace(pathname, { scroll: false });
  }

  const results = useMemo(
    () => searchCourses({ query, country, subject, level, intake }),
    [query, country, subject, level, intake]
  );

  const subjects = useMemo(
    () => Array.from(new Set(courses.map((course) => course.subject))).sort(),
    []
  );
  const levels = useMemo(
    () => Array.from(new Set(courses.map((course) => course.level))).sort(),
    []
  );
  const intakes = useMemo(
    () => Array.from(new Set(courses.flatMap((course) => course.intake))).sort(),
    []
  );

  const hasFilters = Boolean(query || country || subject || level || intake);

  return (
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">Find your path</p>
        <h1>
          Courses worth <em>exploring.</em>
        </h1>
        <p className="hero-intro">
          Search the demo library by destination, subject, study level, or
          intake. Filters sync with the URL so you can share or bookmark your
          shortlist view.
        </p>
        <DemoNotice message="Demo listings only. Course details, durations, intakes, and tuition amounts are illustrative, not official." />
      </header>

      <section className="course-finder__filters" aria-label="Filter courses">
        <label>
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="Course, university, city…"
          />
        </label>

        <label>
          Destination
          <select
            value={country}
            onChange={(e) => updateParam("country", e.target.value)}
          >
            <option value="">All destinations</option>
            <option value="India">India</option>
            <option value="Malaysia">Malaysia</option>
          </select>
        </label>

        <label>
          Subject
          <select
            value={subject}
            onChange={(e) => updateParam("subject", e.target.value)}
          >
            <option value="">All subjects</option>
            {subjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Study level
          <select
            value={level}
            onChange={(e) => updateParam("level", e.target.value)}
          >
            <option value="">All levels</option>
            {levels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Intake
          <select
            value={intake}
            onChange={(e) => updateParam("intake", e.target.value)}
          >
            <option value="">Any intake</option>
            {intakes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <button type="button" onClick={resetFilters} disabled={!hasFilters}>
          Clear filters
        </button>
      </section>

      <section className="course-finder__results" aria-live="polite">
        <div className="results-bar">
          <span>
            Showing {results.length} demo{" "}
            {results.length === 1 ? "course" : "courses"}
          </span>
          <Link className="text-link" href="/saved">
            View Saved &amp; Compare →
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No courses match those filters.</h2>
            <p>Try a different subject, intake, or clear some filters.</p>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="course-grid">
            {results.map((course) => {
              const university = universities.find(
                (item) => item.slug === course.universitySlug
              );

              return (
                <article className="course-card" key={course.slug}>
                  <div className="card-top-row">
                    <p className="eyebrow">
                      {course.country} · {course.city}
                    </p>
                    <SaveButton
                      type="course"
                      slug={course.slug}
                      label={course.title}
                    />
                  </div>
                  <h2>
                    <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                  </h2>
                  <p className="card-subtitle">
                    {university ? (
                      <Link href={`/universities/${university.slug}`}>
                        {university.name}
                      </Link>
                    ) : (
                      "Institution details unavailable"
                    )}
                  </p>
                  <p className="muted-text">{course.overview}</p>

                  <dl>
                    <div>
                      <dt>Subject</dt>
                      <dd>{course.subject}</dd>
                    </div>
                    <div>
                      <dt>Level</dt>
                      <dd>{course.level}</dd>
                    </div>
                    <div>
                      <dt>Duration</dt>
                      <dd>{course.duration}</dd>
                    </div>
                    <div>
                      <dt>Demo tuition</dt>
                      <dd>{formatTuition(course.demoTuition)}</dd>
                    </div>
                  </dl>

                  <p className="course-card__intakes">
                    Intakes: {course.intake.join(", ")}
                  </p>
                  <div className="hero-actions" style={{ marginTop: "auto" }}>
                    <Link
                      className="text-link"
                      href={`/courses/${course.slug}`}
                    >
                      Explore course <span aria-hidden="true">↗</span>
                    </Link>
                    {university && (
                      <Link
                        className="text-link"
                        href={`/universities/${university.slug}`}
                        style={{ color: "var(--muted)" }}
                      >
                        View institution →
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
