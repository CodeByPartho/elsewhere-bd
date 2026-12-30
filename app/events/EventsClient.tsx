"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { searchEvents } from "@/lib/content";
import { ArrowUpRightIcon, CalendarIcon, MapPinIcon } from "@/components/Icons";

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
    <div className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <header className="page-header">
        <p className="eyebrow">2027 Intake Briefings &amp; Clinics</p>
        <h1>
          Live webinars &amp; Dhaka <em>advisory sessions.</em>
        </h1>
        <p className="lead">
          Join upcoming online webinars or book a 1-on-1 profile review slot at
          our Banani advisory lounge. Registrations include an instant calendar
          invite (.ics) and booking reference.
        </p>
      </header>

      <section className="filter-bar" aria-label="Filter events">
        <label>
          Search Sessions
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam("q", e.target.value)}
            placeholder="EMGS, Banani, scholarship, 2027…"
          />
        </label>

        <label>
          Format
          <select
            value={format}
            onChange={(e) => updateParam("format", e.target.value)}
          >
            <option value="">All formats</option>
            <option value="Online">Online Webinar</option>
            <option value="In person">In-Person (Dhaka)</option>
          </select>
        </label>

        {(query || format) && (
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

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>No sessions match those filters.</h2>
          <p>Try viewing all session formats or clearing your search.</p>
          <button
            type="button"
            className="button button-dark"
            onClick={resetFilters}
          >
            Show all sessions
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {results.map((ev) => (
            <article
              className="surface-card surface-card--interactive"
              key={ev.slug}
            >
              <div className="card-top">
                <span
                  className={
                    ev.format === "Online"
                      ? "pill pill--accent"
                      : "pill pill--lime"
                  }
                >
                  {ev.format}
                </span>
                <span className="pill">{ev.seatsNote.split("·")[0].trim()}</span>
              </div>
              <h2 className="card-title">
                <Link href={`/events/${ev.slug}`}>{ev.title}</Link>
              </h2>
              <p className="card-sub">
                <CalendarIcon size={14} /> {ev.dateLabel} · {ev.timeLabel}
              </p>
              <p className="card-sub" style={{ marginTop: "-0.35rem" }}>
                <MapPinIcon size={14} /> {ev.location}
              </p>
              <p className="card-desc">{ev.summary}</p>
              <div className="card-footer">
                <Link className="text-link" href={`/events/${ev.slug}`}>
                  Reserve seat <ArrowUpRightIcon size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
