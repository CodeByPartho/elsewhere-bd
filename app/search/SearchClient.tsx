"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  formatTuition,
  getUniversity,
  searchSite,
} from "@/lib/content";
import DemoNotice from "@/components/DemoNotice";
import SaveButton from "@/components/SaveButton";

export default function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = searchParams.get("q") ?? "";

  function setQuery(val: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (val) params.set("q", val);
    else params.delete("q");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const results = useMemo(() => searchSite(query), [query]);
  const totalCount =
    results.courses.length +
    results.universities.length +
    results.scholarships.length +
    results.resources.length +
    results.events.length;

  return (
    <div className="course-finder">
      <header className="course-finder__intro">
        <p className="eyebrow">Site-wide search</p>
        <h1>
          Search across the whole <em>library.</em>
        </h1>
        <p className="hero-intro">
          Find demo courses, universities, scholarships, planning guides, and
          events from a single search bar.
        </p>
        <DemoNotice compact />
      </header>

      <section className="filter-bar" aria-label="Search site">
        <label style={{ gridColumn: "1 / -1" }}>
          Search everything
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'Malaysia', 'Computer Science', 'budget', 'Dhaka', 'Foundation'…"
            autoFocus
          />
        </label>
      </section>

      <div className="results-bar" aria-live="polite">
        <span>
          {totalCount} matching demo {totalCount === 1 ? "result" : "results"}
          {query ? ` for "${query}"` : " across all categories"}
        </span>
        {query && (
          <button
            type="button"
            className="chip"
            onClick={() => setQuery("")}
          >
            Clear search ✕
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="empty-state">
          <h2>No results found for &ldquo;{query}&rdquo;.</h2>
          <p>
            Try a broader keyword like &ldquo;India&rdquo;,
            &ldquo;Malaysia&rdquo;, &ldquo;Business&rdquo;, or
            &ldquo;visa&rdquo;.
          </p>
          <button type="button" onClick={() => setQuery("")}>
            Show all items
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "2.5rem" }}>
          {results.courses.length > 0 && (
            <section>
              <div className="results-bar">
                <h2 style={{ margin: 0, fontSize: "1.6rem" }}>
                  Courses ({results.courses.length})
                </h2>
                <Link
                  className="text-link"
                  href={query ? `/courses?q=${encodeURIComponent(query)}` : "/courses"}
                >
                  Open Course Finder →
                </Link>
              </div>
              <div className="course-grid">
                {results.courses.map((c) => {
                  const uni = getUniversity(c.universitySlug);
                  return (
                    <article className="course-card" key={c.slug}>
                      <div className="card-top-row">
                        <p className="eyebrow">
                          {c.country} · {c.city}
                        </p>
                        <SaveButton type="course" slug={c.slug} label={c.title} />
                      </div>
                      <h3>
                        <Link href={`/courses/${c.slug}`}>{c.title}</Link>
                      </h3>
                      <p className="card-subtitle">{uni?.name}</p>
                      <p className="card-meta">
                        {c.level} · {formatTuition(c.demoTuition)}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {results.universities.length > 0 && (
            <section>
              <div className="results-bar">
                <h2 style={{ margin: 0, fontSize: "1.6rem" }}>
                  Universities ({results.universities.length})
                </h2>
                <Link
                  className="text-link"
                  href={
                    query
                      ? `/universities?q=${encodeURIComponent(query)}`
                      : "/universities"
                  }
                >
                  Open Directory →
                </Link>
              </div>
              <div className="card-grid">
                {results.universities.map((u) => (
                  <article className="content-card" key={u.slug}>
                    <div className="card-top-row">
                      <p className="eyebrow">
                        {u.country} · {u.city}
                      </p>
                      <SaveButton type="university" slug={u.slug} label={u.name} />
                    </div>
                    <h3>
                      <Link href={`/universities/${u.slug}`}>{u.name}</Link>
                    </h3>
                    <p className="muted-text">{u.summary}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {results.scholarships.length > 0 && (
            <section>
              <div className="results-bar">
                <h2 style={{ margin: 0, fontSize: "1.6rem" }}>
                  Scholarships ({results.scholarships.length})
                </h2>
                <Link className="text-link" href="/scholarships">
                  All Scholarships →
                </Link>
              </div>
              <div className="card-grid card-grid--three">
                {results.scholarships.map((s) => (
                  <article className="content-card" key={s.slug}>
                    <p className="eyebrow">{s.country}</p>
                    <h3>
                      <Link href={`/scholarships/${s.slug}`}>{s.name}</Link>
                    </h3>
                    <p className="card-meta">{s.demoValue}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {results.resources.length > 0 && (
            <section>
              <div className="results-bar">
                <h2 style={{ margin: 0, fontSize: "1.6rem" }}>
                  Resources ({results.resources.length})
                </h2>
                <Link className="text-link" href="/resources">
                  Resource Hub →
                </Link>
              </div>
              <div className="card-grid card-grid--three">
                {results.resources.map((r) => (
                  <article className="content-card" key={r.slug}>
                    <p className="eyebrow">
                      {r.category} · {r.readTime}
                    </p>
                    <h3>
                      <Link href={`/resources/${r.slug}`}>{r.title}</Link>
                    </h3>
                    <p className="muted-text">{r.summary}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {results.events.length > 0 && (
            <section>
              <div className="results-bar">
                <h2 style={{ margin: 0, fontSize: "1.6rem" }}>
                  Events ({results.events.length})
                </h2>
                <Link className="text-link" href="/events">
                  All Events →
                </Link>
              </div>
              <div className="card-grid card-grid--three">
                {results.events.map((ev) => (
                  <article className="content-card" key={ev.slug}>
                    <p className="eyebrow">
                      {ev.format} · {ev.dateLabel}
                    </p>
                    <h3>
                      <Link href={`/events/${ev.slug}`}>{ev.title}</Link>
                    </h3>
                    <p className="muted-text">{ev.summary}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
