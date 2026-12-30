"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { resources, searchResources } from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";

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
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">Student resource hub</p>
        <h1>
          Good questions deserve <em>clear answers.</em>
        </h1>
        <p className="hero-intro">
          Planning guides, application checklists, and family discussion tools
          for students in Bangladesh exploring India and Malaysia.
        </p>
        <DemoNotice
          compact
          message="Demo resource library: expand each guide with verified, dated guidance and official links before launch."
        />
      </header>

      <section className="filter-bar" aria-label="Search resources">
        <label>
          Search guides
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="Budget, visa, documents, intake…"
          />
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(e) => updateParam("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={resetFilters}
          disabled={!query && !category}
        >
          Clear filters
        </button>
      </section>

      <div className="chip-row" role="group" aria-label="Quick category filter">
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

      <section aria-live="polite">
        <div className="results-bar">
          <span>
            Showing {results.length} demo{" "}
            {results.length === 1 ? "guide" : "guides"}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No guides match that search.</h2>
            <p>Try a broader keyword or clear the category filter.</p>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {results.map((item) => (
              <article className="content-card" key={item.slug}>
                <div className="card-top-row">
                  <p className="eyebrow">
                    {item.category} · {item.readTime}
                  </p>
                  <span className="demo-badge">Demo</span>
                </div>
                <h2>
                  <Link href={`/resources/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className="muted-text">{item.summary}</p>
                <div className="tag-row">
                  {item.sections.slice(0, 3).map((sec) => (
                    <span className="pill" key={sec}>
                      {sec}
                    </span>
                  ))}
                </div>
                <Link
                  className="text-link"
                  href={`/resources/${item.slug}`}
                  style={{ marginTop: "auto" }}
                >
                  Read guide <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
