"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  formatCourseTuition,
  getUniversity,
  searchSite,
} from "@/lib/content";
import SaveButton from "@/components/SaveButton";
import { ArrowUpRightIcon, ExternalLinkIcon, MapPinIcon } from "@/components/Icons";

type Tab = "all" | "universities" | "courses" | "scholarships" | "resources" | "events";

export default function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = searchParams.get("q") ?? "";
  const [activeTab, setActiveTab] = useState<Tab>("all");

  function setQuery(val: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (val) params.set("q", val);
    else params.delete("q");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const results = useMemo(() => searchSite(query), [query]);
  const totalCount =
    results.universities.length +
    results.courses.length +
    results.scholarships.length +
    results.resources.length +
    results.events.length;

  const show = (tab: Exclude<Tab, "all">) =>
    (activeTab === "all" || activeTab === tab) && results[tab].length > 0;

  return (
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">Site-Wide Search</p>
        <h1>
          Search universities, courses, awards &amp; <em>guides.</em>
        </h1>
        <p className="lead">
          Instant live search across all 100 verified institutions, 60 programs,
          14 scholarships, 10 guides, and upcoming sessions.
        </p>
      </header>

      <section className="filter-bar" aria-label="Search site">
        <label style={{ gridColumn: "1 / -1" }}>
          Search everything
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'IIT', 'Monash', 'Computer Science', 'ICCR', 'EMGS', 'Kolkata'…"
            autoFocus
          />
        </label>
      </section>

      <div className="chip-row" role="tablist" aria-label="Filter result type">
        {(
          [
            ["all", `All (${totalCount})`],
            ["universities", `Universities (${results.universities.length})`],
            ["courses", `Courses (${results.courses.length})`],
            ["scholarships", `Scholarships (${results.scholarships.length})`],
            ["resources", `Guides (${results.resources.length})`],
            ["events", `Sessions (${results.events.length})`],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            className={`chip ${activeTab === key ? "chip--active" : ""}`}
            onClick={() => setActiveTab(key)}
          >
            {label}
          </button>
        ))}
        {query && (
          <button
            type="button"
            className="chip"
            onClick={() => setQuery("")}
          >
            Clear search
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="empty-state">
          <h2>No matches for &ldquo;{query}&rdquo;.</h2>
          <p>
            Try searching by country (&ldquo;India&rdquo;, &ldquo;Malaysia&rdquo;),
            city (&ldquo;Bengaluru&rdquo;, &ldquo;Kuala Lumpur&rdquo;), or subject
            (&ldquo;Business&rdquo;, &ldquo;Engineering&rdquo;).
          </p>
          <button
            type="button"
            className="button button-dark"
            onClick={() => setQuery("")}
          >
            Show all entries
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "2.6rem" }}>
          {show("universities") && (
            <section>
              <div className="results-toolbar">
                <h2 style={{ margin: 0, fontSize: "1.35rem" }}>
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
                  Open full directory <ArrowUpRightIcon size={14} />
                </Link>
              </div>
              <div className="grid-3">
                {results.universities
                  .slice(0, activeTab === "universities" ? 100 : 6)
                  .map((u) => (
                    <article
                      className="surface-card surface-card--interactive"
                      key={u.slug}
                    >
                      <div className="card-top">
                        <span className="pill">{u.type}</span>
                        <SaveButton type="university" slug={u.slug} label={u.name} />
                      </div>
                      <h3 className="card-title">
                        <Link href={`/universities/${u.slug}`}>{u.name}</Link>
                      </h3>
                      <p className="card-sub">
                        <MapPinIcon size={13} /> {u.city}, {u.country}
                      </p>
                      <div className="card-footer">
                        <Link className="text-link" href={`/universities/${u.slug}`}>
                          Profile <ArrowUpRightIcon size={14} />
                        </Link>
                        <a
                          className="text-link"
                          href={u.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--muted)", fontSize: "0.78rem" }}
                        >
                          Official <ExternalLinkIcon size={12} />
                        </a>
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {show("courses") && (
            <section>
              <div className="results-toolbar">
                <h2 style={{ margin: 0, fontSize: "1.35rem" }}>
                  Courses ({results.courses.length})
                </h2>
                <Link
                  className="text-link"
                  href={
                    query
                      ? `/courses?q=${encodeURIComponent(query)}`
                      : "/courses"
                  }
                >
                  Open Course Finder <ArrowUpRightIcon size={14} />
                </Link>
              </div>
              <div className="grid-3">
                {results.courses
                  .slice(0, activeTab === "courses" ? 60 : 6)
                  .map((c) => {
                    const uni = getUniversity(c.universitySlug);
                    return (
                      <article
                        className="surface-card surface-card--interactive"
                        key={c.slug}
                      >
                        <div className="card-top">
                          <span className="pill pill--accent">{c.level}</span>
                          <SaveButton type="course" slug={c.slug} label={c.title} />
                        </div>
                        <h3 className="card-title">
                          <Link href={`/courses/${c.slug}`}>{c.title}</Link>
                        </h3>
                        <p className="card-sub">
                          {uni?.shortName} · {c.city}, {c.country}
                        </p>
                        <p className="card-desc" style={{ marginBottom: 0 }}>
                          {c.duration} ·{" "}
                          {formatCourseTuition(c.annualTuition, "bdt")}
                        </p>
                      </article>
                    );
                  })}
              </div>
            </section>
          )}

          {show("scholarships") && (
            <section>
              <div className="results-toolbar">
                <h2 style={{ margin: 0, fontSize: "1.35rem" }}>
                  Scholarships ({results.scholarships.length})
                </h2>
                <Link className="text-link" href="/scholarships">
                  All Scholarships <ArrowUpRightIcon size={14} />
                </Link>
              </div>
              <div className="grid-3">
                {results.scholarships.map((s) => (
                  <article
                    className="surface-card surface-card--interactive"
                    key={s.slug}
                  >
                    <span
                      className="pill pill--lime"
                      style={{ width: "fit-content", marginBottom: "0.45rem" }}
                    >
                      {s.country} · {s.category}
                    </span>
                    <h3 className="card-title">
                      <Link href={`/scholarships/${s.slug}`}>{s.name}</Link>
                    </h3>
                    <p className="card-desc" style={{ marginBottom: 0 }}>
                      {s.coverage}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {show("resources") && (
            <section>
              <div className="results-toolbar">
                <h2 style={{ margin: 0, fontSize: "1.35rem" }}>
                  Guides ({results.resources.length})
                </h2>
                <Link className="text-link" href="/resources">
                  All Guides <ArrowUpRightIcon size={14} />
                </Link>
              </div>
              <div className="grid-3">
                {results.resources.map((r) => (
                  <article
                    className="surface-card surface-card--interactive"
                    key={r.slug}
                  >
                    <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                      {r.category} · {r.readTime}
                    </p>
                    <h3 className="card-title">
                      <Link href={`/resources/${r.slug}`}>{r.title}</Link>
                    </h3>
                    <p className="card-desc" style={{ marginBottom: 0 }}>
                      {r.summary}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {show("events") && (
            <section>
              <div className="results-toolbar">
                <h2 style={{ margin: 0, fontSize: "1.35rem" }}>
                  Upcoming Info Sessions ({results.events.length})
                </h2>
                <Link className="text-link" href="/events">
                  All Sessions <ArrowUpRightIcon size={14} />
                </Link>
              </div>
              <div className="grid-3">
                {results.events.map((ev) => (
                  <article
                    className="surface-card surface-card--interactive"
                    key={ev.slug}
                  >
                    <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                      {ev.format} · {ev.dateLabel}
                    </p>
                    <h3 className="card-title">
                      <Link href={`/events/${ev.slug}`}>{ev.title}</Link>
                    </h3>
                    <p className="card-desc" style={{ marginBottom: 0 }}>
                      {ev.location}
                    </p>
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
