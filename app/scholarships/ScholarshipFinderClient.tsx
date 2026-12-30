"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { scholarships, searchScholarships } from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";

export default function ScholarshipFinderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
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
    () => searchScholarships(query, country, level),
    [query, country, level]
  );

  const levels = useMemo(
    () => Array.from(new Set(scholarships.flatMap((s) => s.level))).sort(),
    []
  );
  const hasFilters = Boolean(query || country || level);

  return (
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">Scholarship search</p>
        <h1>
          Explore funding information <em>carefully.</em>
        </h1>
        <p className="hero-intro">
          Filter illustrative scholarship listings by destination and study
          level. Before publishing live awards, verify every eligibility rule,
          value, deadline, and official provider link.
        </p>
        <DemoNotice message="Demo scholarships only: no active award amounts, eligibility rules, or deadlines are represented." />
      </header>

      <section className="filter-bar" aria-label="Filter scholarships">
        <label>
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="Award name, keyword…"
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
            {results.length === 1 ? "scholarship" : "scholarships"}
          </span>
          <Link className="text-link" href="/resources/scholarship-search-tips">
            Scholarship search tips →
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No demo scholarships match those filters.</h2>
            <p>Try selecting another study level or clearing filters.</p>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {results.map((award) => (
              <article className="content-card" key={award.slug}>
                <div className="card-top-row">
                  <p className="eyebrow">
                    {award.country === "Both"
                      ? "India & Malaysia"
                      : award.country}
                  </p>
                  <span className="demo-badge">Demo</span>
                </div>
                <h2>
                  <Link href={`/scholarships/${award.slug}`}>{award.name}</Link>
                </h2>
                <p className="muted-text">{award.summary}</p>
                <div className="tag-row">
                  {award.level.map((lvl) => (
                    <span className="pill" key={lvl}>
                      {lvl}
                    </span>
                  ))}
                  <span className="pill pill--accent">{award.demoValue}</span>
                </div>
                <p className="card-meta">{award.deadlineNote}</p>
                <Link
                  className="text-link"
                  href={`/scholarships/${award.slug}`}
                  style={{ marginTop: "auto" }}
                >
                  View scholarship details <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
