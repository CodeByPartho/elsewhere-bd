"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { searchEvents } from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";

export default function EventsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const format = searchParams.get("format") ?? "";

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

  const results = useMemo(() => searchEvents(query, format), [query, format]);

  return (
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">Events &amp; sessions</p>
        <h1>
          Meet, ask questions, and explore <em>your options.</em>
        </h1>
        <p className="hero-intro">
          Browse illustrative workshops, webinars, and Dhaka planning sessions.
          Open any event to preview the demo registration flow.
        </p>
        <DemoNotice message="Demo events only: no live sessions are currently scheduled. Replace with real dates, time zones, and registration links before publishing." />
      </header>

      <section className="filter-bar" aria-label="Filter events">
        <label>
          Search events
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="Topic, Dhaka, online…"
          />
        </label>

        <label>
          Format
          <select
            value={format}
            onChange={(e) => updateParam("format", e.target.value)}
          >
            <option value="">All formats</option>
            <option value="Online">Online</option>
            <option value="In person">In person</option>
          </select>
        </label>

        <button
          type="button"
          onClick={resetFilters}
          disabled={!query && !format}
        >
          Clear filters
        </button>
      </section>

      <section aria-live="polite">
        <div className="results-bar">
          <span>
            Showing {results.length} demo{" "}
            {results.length === 1 ? "event" : "events"}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h2>No demo events match those filters.</h2>
            <p>Try viewing all event formats or clearing your search.</p>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="card-grid card-grid--three">
            {results.map((item) => (
              <article className="content-card" key={item.slug}>
                <div className="card-top-row">
                  <p className="eyebrow">{item.format}</p>
                  <span className="demo-badge">Demo</span>
                </div>
                <h2>
                  <Link href={`/events/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className="card-meta">
                  {item.dateLabel} · {item.location}
                </p>
                <p className="muted-text">{item.summary}</p>
                <Link
                  className="text-link"
                  href={`/events/${item.slug}`}
                  style={{ marginTop: "auto" }}
                >
                  View event &amp; register <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
