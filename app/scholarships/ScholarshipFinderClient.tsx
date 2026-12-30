"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  scholarships,
  searchScholarships,
  type ScholarshipCategory,
} from "@/lib/content";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  SlidersIcon,
} from "@/components/Icons";

export default function ScholarshipFinderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
  const level = searchParams.get("level") ?? "";
  const category = (searchParams.get("category") ?? "") as
    | ScholarshipCategory
    | "";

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
    () => searchScholarships(query, country, level, category),
    [query, country, level, category]
  );

  const levels = useMemo(
    () => Array.from(new Set(scholarships.flatMap((s) => s.levels))).sort(),
    []
  );
  const hasFilters = Boolean(query || country || level || category);
  const secondaryFilterCount = [country, level, category].filter(Boolean).length;
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">Scholarships · {scholarships.length} Verified Programs</p>
        <h1>
          Government &amp; university <em>funding options.</em>
        </h1>
        <p className="lead">
          Explore ICCR Suborno Jayanti, Study in India fee waivers, Malaysia MIS
          &amp; MTCP, and institutional merit awards open to Bangladeshi
          students—each linked directly to its official portal.
        </p>
      </header>

      <section className="filter-bar" aria-label="Filter scholarships">
        <div className="filter-bar__primary">
          <label>
            Search
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="ICCR, MIS, SAARC, Monash, Taylor's…"
            />
          </label>

          <button
            type="button"
            className={`filter-mobile-toggle ${filtersOpen ? "is-open" : ""}`}
            aria-expanded={filtersOpen}
            aria-controls="scholarship-filter-controls"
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
          id="scholarship-filter-controls"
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
            Funding Type
            <select
              value={category}
              onChange={(e) => updateParam("category", e.target.value)}
            >
              <option value="">All types</option>
              <option value="Government">Government</option>
              <option value="SAARC & Regional">SAARC &amp; Regional</option>
              <option value="University Merit">University Merit</option>
            </select>
          </label>

          <label>
            Study Level
            <select
              value={level}
              onChange={(e) => updateParam("level", e.target.value)}
            >
              <option value="">All levels</option>
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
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
          {results.length === 1 ? "scholarship" : "scholarships"}
        </span>
        <Link className="text-link" href="/resources/scholarship-application-strategy">
          Scholarship strategy guide <ArrowUpRightIcon size={14} />
        </Link>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>No scholarships match those filters.</h2>
          <p>Try clearing a study-level or funding-type filter.</p>
          <button
            type="button"
            className="button button-dark"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {results.map((award) => (
            <article
              className="surface-card surface-card--interactive"
              key={award.slug}
            >
              <div className="card-top">
                <span className="pill pill--lime">{award.category}</span>
                <span className="pill">{award.country}</span>
              </div>
              <h2 className="card-title">
                <Link href={`/scholarships/${award.slug}`}>{award.name}</Link>
              </h2>
              <p className="card-sub">{award.provider}</p>
              <p className="card-desc">{award.summary}</p>
              <dl className="spec-grid">
                <div>
                  <dt>Coverage</dt>
                  <dd>{award.coverage}</dd>
                </div>
                <div>
                  <dt>Typical Cycle</dt>
                  <dd>{award.typicalWindow}</dd>
                </div>
              </dl>
              <div className="tag-row" style={{ marginTop: 0 }}>
                {award.levels.map((lvl) => (
                  <span className="pill" key={lvl}>
                    {lvl}
                  </span>
                ))}
              </div>
              <div className="card-footer">
                <Link className="text-link" href={`/scholarships/${award.slug}`}>
                  Full eligibility <ArrowUpRightIcon size={14} />
                </Link>
                <a
                  className="text-link"
                  href={award.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                >
                  Official portal <ExternalLinkIcon size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
