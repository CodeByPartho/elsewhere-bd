"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  getCoursesForUniversity,
  searchUniversities,
  universities,
  type UniversityFilters,
  type UniversityType,
} from "@/lib/content";
import SaveButton from "@/components/SaveButton";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  SlidersIcon,
} from "@/components/Icons";

const PAGE_SIZE = 12;

export default function UniversityDirectoryClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const country = searchParams.get("country") ?? "";
  const type = (searchParams.get("type") ?? "") as UniversityType | "";
  const city = searchParams.get("city") ?? "";
  const subject = searchParams.get("subject") ?? "";
  const level = searchParams.get("level") ?? "";
  const sort = (searchParams.get("sort") ?? "alpha") as NonNullable<
    UniversityFilters["sort"]
  >;
  const pageParam = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    if (key === "country") params.delete("city");
    if (key !== "page") params.delete("page");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function resetFilters() {
    router.replace(pathname, { scroll: false });
  }

  const results = useMemo(
    () =>
      searchUniversities({ query, country, type, city, subject, level, sort }),
    [query, country, type, city, subject, level, sort]
  );

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(pageParam, totalPages);
  const paginated = results.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const cities = useMemo(() => {
    const scoped = country
      ? universities.filter((u) => u.country === country)
      : universities;
    return Array.from(new Set(scoped.map((u) => u.city))).sort();
  }, [country]);

  const subjects = useMemo(
    () =>
      Array.from(new Set(universities.flatMap((u) => u.subjects))).sort(),
    []
  );
  const levels = useMemo(
    () => Array.from(new Set(universities.flatMap((u) => u.levels))).sort(),
    []
  );

  const indiaCount = universities.filter((u) => u.country === "India").length;
  const malaysiaCount = universities.filter(
    (u) => u.country === "Malaysia"
  ).length;
  const hasFilters = Boolean(
    query || country || type || city || subject || level || sort !== "alpha"
  );
  const secondaryFilterCount = [
    city,
    type,
    subject,
    level,
    sort !== "alpha" ? sort : "",
  ].filter(Boolean).length;
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">
          Verified Directory · {universities.length} Accredited Universities
        </p>
        <h1>
          Research 100 real universities across <em>India &amp; Malaysia.</em>
        </h1>
        <p className="lead">
          {indiaCount} Indian public &amp; private institutions and{" "}
          {malaysiaCount} Malaysian public, private &amp; UK/Australian branch
          campuses—each verified with its direct official portal, accreditation,
          and indicative international tuition band.
        </p>
      </header>

      <div className="chip-row" role="group" aria-label="Quick country filter">
        <button
          type="button"
          className={`chip ${!country ? "chip--active" : ""}`}
          onClick={() => updateParam("country", "")}
        >
          All Countries ({universities.length})
        </button>
        <button
          type="button"
          className={`chip ${country === "India" ? "chip--active" : ""}`}
          onClick={() => updateParam("country", "India")}
        >
          India ({indiaCount})
        </button>
        <button
          type="button"
          className={`chip ${country === "Malaysia" ? "chip--active" : ""}`}
          onClick={() => updateParam("country", "Malaysia")}
        >
          Malaysia ({malaysiaCount})
        </button>
        <button
          type="button"
          className={`chip ${type === "Public" ? "chip--active" : ""}`}
          onClick={() =>
            updateParam("type", type === "Public" ? "" : "Public")
          }
        >
          Public Universities
        </button>
        <button
          type="button"
          className={`chip ${
            type === "International Branch" ? "chip--active" : ""
          }`}
          onClick={() =>
            updateParam(
              "type",
              type === "International Branch" ? "" : "International Branch"
            )
          }
        >
          UK / AU Branch Campuses
        </button>
      </div>

      <section className="filter-bar" aria-label="Filter universities">
        <div className="filter-bar__primary">
          <label>
            Search
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="IIT, Monash, Kolkata, NAAC, MQA…"
            />
          </label>

          <button
            type="button"
            className={`filter-mobile-toggle ${filtersOpen ? "is-open" : ""}`}
            aria-expanded={filtersOpen}
            aria-controls="uni-filter-controls"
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
          id="uni-filter-controls"
          className={`filter-bar__controls ${filtersOpen ? "is-open" : ""}`}
        >
          <label>
            City
            <select
              value={city}
              onChange={(e) => updateParam("city", e.target.value)}
            >
              <option value="">All cities ({cities.length})</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label>
            Institution Type
            <select
              value={type}
              onChange={(e) => updateParam("type", e.target.value)}
            >
              <option value="">All types</option>
              <option value="Public">Public</option>
              <option value="Private">Private</option>
              <option value="International Branch">International Branch</option>
            </select>
          </label>

          <label>
            Subject Area
            <select
              value={subject}
              onChange={(e) => updateParam("subject", e.target.value)}
            >
              <option value="">All subjects</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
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
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l}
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
              <option value="alpha">Name (A–Z)</option>
              <option value="courses">Most Indexed Courses</option>
              <option value="oldest">Oldest Established</option>
              <option value="newest">Newest Established</option>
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
          Showing <strong>{results.length}</strong> of {universities.length}{" "}
          verified universities
          {totalPages > 1 ? ` · Page ${currentPage} of ${totalPages}` : ""}
        </span>
        <Link className="text-link" href="/saved">
          Compare saved universities <ArrowUpRightIcon size={14} />
        </Link>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>No universities match those filters.</h2>
          <p>
            Try clearing the city or subject filter to inspect more institutions.
          </p>
          <button
            type="button"
            className="button button-dark"
            onClick={resetFilters}
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid-3">
            {paginated.map((uni) => {
              const linkedCount = getCoursesForUniversity(uni.slug).length;
              const badgeClass =
                uni.type === "Public"
                  ? "pill pill--public"
                  : uni.type === "International Branch"
                    ? "pill pill--branch"
                    : "pill pill--private";

              return (
                <article
                  className="surface-card surface-card--interactive"
                  key={uni.slug}
                >
                  <div className="card-top">
                    <span className={badgeClass}>{uni.type}</span>
                    <SaveButton
                      type="university"
                      slug={uni.slug}
                      label={uni.name}
                    />
                  </div>

                  <h2 className="card-title">
                    <Link href={`/universities/${uni.slug}`}>{uni.name}</Link>
                  </h2>

                  <p className="card-sub">
                    <MapPinIcon size={14} />
                    <span>
                      {uni.city}, {uni.country} · Est. {uni.established}
                    </span>
                  </p>

                  <p className="card-desc">{uni.summary}</p>

                  <div className="tag-row" style={{ marginTop: 0 }}>
                    {uni.subjects.slice(0, 3).map((sub) => (
                      <span className="pill" key={sub}>
                        {sub}
                      </span>
                    ))}
                    {uni.subjects.length > 3 && (
                      <span className="pill">+{uni.subjects.length - 3}</span>
                    )}
                  </div>

                  <dl className="spec-grid">
                    <div>
                      <dt>Accreditation</dt>
                      <dd>{uni.accreditation}</dd>
                    </div>
                    <div>
                      <dt>Indicative Band</dt>
                      <dd>{uni.tuitionBand.split("(")[0].trim()}</dd>
                    </div>
                  </dl>

                  <div className="card-footer">
                    <Link
                      className="text-link"
                      href={`/universities/${uni.slug}`}
                    >
                      Profile
                      {linkedCount > 0
                        ? ` (${linkedCount} ${
                            linkedCount === 1 ? "course" : "courses"
                          })`
                        : ""}{" "}
                      <ArrowUpRightIcon size={14} />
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
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="University directory pages">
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
