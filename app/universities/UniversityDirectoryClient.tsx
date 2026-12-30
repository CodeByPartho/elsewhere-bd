"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  getCoursesForUniversity,
  searchUniversities,
  universities,
} from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";
import SaveButton from "@/components/SaveButton";

export default function UniversityDirectoryClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
  const subject = searchParams.get("subject") ?? "";
  const level = searchParams.get("level") ?? "";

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
    () => searchUniversities(query, country, subject, level),
    [query, country, subject, level]
  );

  const subjects = useMemo(
    () =>
      Array.from(new Set(universities.flatMap((u) => u.subjects))).sort(),
    []
  );
  const levels = useMemo(
    () => Array.from(new Set(universities.flatMap((u) => u.levels))).sort(),
    []
  );
  const hasFilters = Boolean(query || country || subject || level);

  return (
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">University directory</p>
        <h1>
          Research institutions before you <em>shortlist.</em>
        </h1>
        <p className="hero-intro">
          Browse illustrative university profiles across India and Malaysia,
          inspect linked demo courses, and save institutions to compare
          side-by-side.
        </p>
        <DemoNotice message="Demo institutions only. Replace with verified partner or directory universities and link each profile to its official website." />
      </header>

      <section className="filter-bar" aria-label="Filter universities">
        <label>
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="Institution, city, subject…"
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
          Subject area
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

        <button type="button" onClick={resetFilters} disabled={!hasFilters}>
          Clear filters
        </button>
      </section>

      <section aria-live="polite">
        <div className="results-bar">
          <span>
            Showing {results.length} demo{" "}
            {results.length === 1 ? "institution" : "institutions"}
          </span>
          <Link className="text-link" href="/saved">
            Compare saved universities →
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No institutions match those filters.</h2>
            <p>Try broadening your subject or destination filter.</p>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {results.map((uni) => {
              const linkedCourses = getCoursesForUniversity(uni.slug);
              return (
                <article className="content-card" key={uni.slug}>
                  <div className="card-top-row">
                    <p className="eyebrow">
                      {uni.country} · {uni.city}
                    </p>
                    <SaveButton
                      type="university"
                      slug={uni.slug}
                      label={uni.name}
                    />
                  </div>
                  <h2>
                    <Link href={`/universities/${uni.slug}`}>{uni.name}</Link>
                  </h2>
                  <p className="muted-text">{uni.summary}</p>
                  <div className="tag-row">
                    {uni.subjects.map((sub) => (
                      <span className="pill" key={sub}>
                        {sub}
                      </span>
                    ))}
                  </div>
                  <p className="card-meta">
                    Levels: {uni.levels.join(", ")} · {linkedCourses.length}{" "}
                    demo {linkedCourses.length === 1 ? "course" : "courses"}
                  </p>
                  <Link
                    className="text-link"
                    href={`/universities/${uni.slug}`}
                    style={{ marginTop: "auto" }}
                  >
                    View profile &amp; courses <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
