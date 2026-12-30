"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRightIcon, SearchIcon } from "@/components/Icons";

type Tab = "courses" | "universities" | "scholarships";

const SUBJECT_OPTIONS = [
  "Computer Science",
  "Engineering",
  "Business",
  "Health Sciences",
  "Data Science",
  "Design",
  "Law",
  "Economics",
  "Hospitality",
  "Architecture",
];

export default function HeroFinder() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("courses");
  const [country, setCountry] = useState("");
  const [filterTwo, setFilterTwo] = useState("");
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (country) params.set("country", country);

    if (tab === "courses") {
      if (filterTwo) params.set("subject", filterTwo);
      router.push(params.toString() ? `/courses?${params}` : "/courses");
    } else if (tab === "universities") {
      if (filterTwo) params.set("type", filterTwo);
      router.push(params.toString() ? `/universities?${params}` : "/universities");
    } else {
      if (filterTwo) params.set("level", filterTwo);
      router.push(params.toString() ? `/scholarships?${params}` : "/scholarships");
    }
  }

  return (
    <div className="hero-finder">
      <div className="hero-finder__tabs" role="tablist" aria-label="Search type">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "courses"}
          className={tab === "courses" ? "is-active" : ""}
          onClick={() => {
            setTab("courses");
            setFilterTwo("");
          }}
        >
          Courses (60)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "universities"}
          className={tab === "universities" ? "is-active" : ""}
          onClick={() => {
            setTab("universities");
            setFilterTwo("");
          }}
        >
          Universities (100)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "scholarships"}
          className={tab === "scholarships" ? "is-active" : ""}
          onClick={() => {
            setTab("scholarships");
            setFilterTwo("");
          }}
        >
          Scholarships (14)
        </button>
      </div>

      <form className="hero-finder__form" onSubmit={handleSubmit}>
        <label className="hero-finder__field">
          <span>Keyword</span>
          <div className="input-with-icon">
            <SearchIcon size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                tab === "courses"
                  ? "Computer Science, MBA, MBBS…"
                  : tab === "universities"
                    ? "IIT, Monash, Taylor's, Kolkata…"
                    : "ICCR, MIS, SAARC, Merit…"
              }
            />
          </div>
        </label>

        <label className="hero-finder__field">
          <span>Destination</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">India &amp; Malaysia</option>
            <option value="India">India (50 unis)</option>
            <option value="Malaysia">Malaysia (50 unis)</option>
          </select>
        </label>

        <label className="hero-finder__field">
          <span>
            {tab === "courses"
              ? "Subject"
              : tab === "universities"
                ? "Institution type"
                : "Study level"}
          </span>
          {tab === "courses" ? (
            <select
              value={filterTwo}
              onChange={(e) => setFilterTwo(e.target.value)}
            >
              <option value="">All subjects</option>
              {SUBJECT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          ) : tab === "universities" ? (
            <select
              value={filterTwo}
              onChange={(e) => setFilterTwo(e.target.value)}
            >
              <option value="">All types</option>
              <option value="Public">Public University</option>
              <option value="Private">Private University</option>
              <option value="International Branch">
                UK / AU Branch Campus
              </option>
            </select>
          ) : (
            <select
              value={filterTwo}
              onChange={(e) => setFilterTwo(e.target.value)}
            >
              <option value="">All levels</option>
              <option value="Foundation">Foundation</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="Doctorate">Doctorate</option>
            </select>
          )}
        </label>

        <button type="submit" className="button button-dark hero-finder__submit">
          <span>Search</span>
          <ArrowUpRightIcon size={16} />
        </button>
      </form>
    </div>
  );
}
