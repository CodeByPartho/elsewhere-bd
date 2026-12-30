"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  courses,
  formatCourseTuition,
  getUniversity,
  searchCourses,
  type CourseFilters,
} from "@/lib/content";
import SaveButton from "@/components/SaveButton";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  SlidersIcon,
} from "@/components/Icons";

const PAGE_SIZE = 12;

export default function CourseFinderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
  const subject = searchParams.get("subject") ?? "";
  const level = searchParams.get("level") ?? "";
  const intake = searchParams.get("intake") ?? "";
  const sort = (searchParams.get("sort") ?? "relevance") as NonNullable<
    CourseFilters["sort"]
  >;
  const pageParam = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

  const [currencyMode, setCurrencyMode] = useState<"bdt" | "local">("bdt");

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== "page") params.delete("page");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function resetFilters() {
    router.replace(pathname, { scroll: false });
  }

  const results = useMemo(
    () => searchCourses({ query, country, subject, level, intake, sort }),
    [query, country, subject, level, intake, sort]
  );

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(pageParam, totalPages);
  const paginated = results.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const subjects = useMemo(
    () => Array.from(new Set(courses.map((c) => c.subject))).sort(),
    []
  );
  const levels = useMemo(
    () => Array.from(new Set(courses.map((c) => c.level))).sort(),
    []
  );
  const intakes = useMemo(
    () => Array.from(new Set(courses.flatMap((c) => c.intake))).sort(),
    []
  );

  const hasFilters = Boolean(
    query || country || subject || level || intake || sort !== "relevance"
  );
  const secondaryFilterCount = [
    country,
    subject,
    level,
    intake,
    sort !== "relevance" ? sort : "",
  ].filter(Boolean).length;
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">Course Finder · {courses.length} Indexed Programs</p>
        <h1>
          Compare degree &amp; foundation <em>tracks.</em>
        </h1>
        <p className="lead">
          Filter accredited undergraduate, foundation, and postgraduate degrees
          across India and Malaysia by subject, intake, duration, and indicative
          BDT or local tuition.
        </p>
      </header>

      <section className="filter-bar" aria-label="Filter courses">
        <div className="filter-bar__primary">
          <label>
            Search
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="Course, university, city…"
            />
          </label>

          <button
            type="button"
            className={`filter-mobile-toggle ${filtersOpen ? "is-open" : ""}`}
            aria-expanded={filtersOpen}
            aria-controls="course-filter-controls"
            onClick={() => setFiltersOpen((prev) => !prev)}
          >
            <SlidersIcon size={15} />
            <span>Filters</span>
            {secondaryFilterCount > 0 && (
              <span className="filter-count">{secondaryFilterCount}</span>
            )}
          </button>
        </div>

        <div
          id="course-filter-controls"
          className={`filter-bar__controls ${filtersOpen ? "is-open" : ""}`}
        >
          <label>
            Destination
            <select
              value={country}
              onChange={(e) => updateParam("country", e.target.value)}
            >
              <option value="">India &amp; Malaysia</option>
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
            Study Level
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

          <label>
            Sort By
            <select
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value)}
            >
              <option value="relevance">Featured order</option>
              <option value="tuition-asc">Tuition: Low to High</option>
              <option value="tuition-desc">Tuition: High to Low</option>
              <option value="duration-asc">Shortest Duration</option>
              <option value="alpha">Alphabetical (A–Z)</option>
            </select>
          </label>

          {hasFilters && (
            <button
              type="button"
              className="button button-outline filter-clear-btn"
              onClick={resetFilters}
            >
              Clear all
            </button>
          )}
        </div>
      </section>

      <div className="results-toolbar" aria-live="polite">
        <span className="tabular">
          Showing <strong>{results.length}</strong>{" "}
          {results.length === 1 ? "program" : "programs"}
          {totalPages > 1 ? ` · Page ${currentPage} of ${totalPages}` : ""}
        </span>

        <div className="results-toolbar__right">
          <div className="segmented" role="group" aria-label="Currency display">
            <button
              type="button"
              className={currencyMode === "bdt" ? "is-active" : ""}
              onClick={() => setCurrencyMode("bdt")}
            >
              BDT (৳)
            </button>
            <button
              type="button"
              className={currencyMode === "local" ? "is-active" : ""}
              onClick={() => setCurrencyMode("local")}
            >
              INR / MYR
            </button>
          </div>

          <Link className="text-link" href="/saved">
            Saved &amp; Compare <ArrowUpRightIcon size={14} />
          </Link>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>No programs match those filters.</h2>
          <p>
            Try clearing a subject or intake filter, or search across all 100
            universities directly.
          </p>
          <div className="actions-row" style={{ justifyContent: "center" }}>
            <button
              type="button"
              className="button button-dark"
              onClick={resetFilters}
            >
              Reset filters
            </button>
            <Link className="button button-outline" href="/universities">
              Browse 100 Universities
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid-3">
            {paginated.map((course) => {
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

                  <h2 className="card-title">
                    <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                  </h2>

                  <p className="card-sub">
                    <MapPinIcon size={14} />
                    {uni ? (
                      <Link href={`/universities/${uni.slug}`}>
                        {uni.name}
                      </Link>
                    ) : (
                      `${course.city}, ${course.country}`
                    )}
                  </p>

                  <p className="card-desc">{course.overview}</p>

                  <dl className="spec-grid">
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
                      <dt>
                        {currencyMode === "bdt"
                          ? "Approx. BDT"
                          : "Approx. Local"}
                      </dt>
                      <dd>
                        {formatCourseTuition(course.annualTuition, currencyMode)}
                      </dd>
                    </div>
                    <div>
                      <dt>Intakes</dt>
                      <dd>{course.intake.slice(0, 2).join(", ")}</dd>
                    </div>
                  </dl>

                  <div className="card-footer">
                    <Link className="text-link" href={`/courses/${course.slug}`}>
                      Full details <ArrowUpRightIcon size={14} />
                    </Link>
                    {uni && (
                      <a
                        className="text-link"
                        href={uni.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                      >
                        Official site <ExternalLinkIcon size={13} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Course pages">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => updateParam("page", String(currentPage - 1))}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={p === currentPage ? "is-active" : ""}
                  aria-current={p === currentPage ? "page" : undefined}
                  onClick={() => updateParam("page", String(p))}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => updateParam("page", String(currentPage + 1))}
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
