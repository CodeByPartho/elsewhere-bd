"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { resources, searchResources } from "@/lib/content";
import { ArrowUpRightIcon } from "@/components/Icons";

export default function ResourcesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";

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

  const categories = useMemo(
    () => Array.from(new Set(resources.map((r) => r.category))).sort(),
    []
  );
  const results = useMemo(
    () => searchResources(query, category),
    [query, category]
  );

  return (
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">
          Guides &amp; Checklists · {resources.length} Articles
        </p>
        <h1>
          Practical reference guides for <em>Bangladeshi students.</em>
        </h1>
        <p className="lead">
          Detailed walkthroughs covering Indian IVAC Student Visas, Malaysia
          EMGS eVAL approvals, BDT study budgets, HSC/A-Level equivalency, and
          MoFA document attestation.
        </p>
      </header>

      <section className="filter-bar" aria-label="Search guides">
        <label>
          Search Guides
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="EMGS, IVAC, IELTS, BDT budget, MoFA…"
          />
        </label>

        <label>
          Topic
          <select
            value={category}
            onChange={(e) => updateParam("category", e.target.value)}
          >
            <option value="">All topics</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        {(query || category) && (
          <button
            type="button"
            className="button button-outline"
            style={{ height: "40px", minHeight: "40px" }}
            onClick={resetFilters}
          >
            Clear
          </button>
        )}
      </section>

      <div className="chip-row" role="group" aria-label="Filter by topic">
        <button
          type="button"
          className={`chip ${!category ? "chip--active" : ""}`}
          onClick={() => updateParam("category", "")}
        >
          All ({resources.length})
        </button>
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            className={`chip ${category === cat ? "chip--active" : ""}`}
            onClick={() => updateParam("category", category === cat ? "" : cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="results-toolbar" aria-live="polite">
        <span className="tabular">
          Showing <strong>{results.length}</strong>{" "}
          {results.length === 1 ? "guide" : "guides"}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>No guides match that search.</h2>
          <p>Try a broader keyword or clear the topic filter.</p>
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
          {results.map((item) => (
            <article
              className="surface-card surface-card--interactive"
              key={item.slug}
            >
              <div className="card-top">
                <span className="pill pill--accent">{item.category}</span>
                <span className="pill">{item.readTime}</span>
              </div>
              <h2 className="card-title">
                <Link href={`/resources/${item.slug}`}>{item.title}</Link>
              </h2>
              <p className="card-desc">{item.summary}</p>
              <div className="card-footer">
                <Link className="text-link" href={`/resources/${item.slug}`}>
                  Read full guide <ArrowUpRightIcon size={14} />
                </Link>
                <span style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                  Updated {item.updatedAt}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
