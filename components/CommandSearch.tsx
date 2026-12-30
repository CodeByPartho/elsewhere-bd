"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchSite } from "@/lib/content";
import { ArrowUpRightIcon, CloseIcon, SearchIcon } from "@/components/Icons";

type CommandSearchProps = {
  open: boolean;
  onClose: () => void;
};

export default function CommandSearch({ open, onClose }: CommandSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const res = searchSite(query);
    return {
      universities: res.universities.slice(0, 5),
      courses: res.courses.slice(0, 5),
      scholarships: res.scholarships.slice(0, 3),
      resources: res.resources.slice(0, 3),
      total:
        res.universities.length +
        res.courses.length +
        res.scholarships.length +
        res.resources.length +
        res.events.length,
    };
  }, [query]);

  if (!open) return null;

  function goToFullSearch() {
    const target = query.trim()
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search";
    onClose();
    router.push(target);
  }

  return (
    <div
      className="cmd-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Quick site search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-input-row">
          <SearchIcon size={18} className="cmd-icon" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                goToFullSearch();
              }
            }}
            placeholder="Search 100 universities, 60 courses, scholarships, or visa guides…"
            aria-label="Search site"
          />
          <button
            type="button"
            className="cmd-close"
            onClick={onClose}
            aria-label="Close search"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="cmd-body">
          {results.total === 0 ? (
            <div className="cmd-empty">
              <p>
                No matches for <strong>&ldquo;{query}&rdquo;</strong>. Try
                searching for &ldquo;IIT&rdquo;, &ldquo;Monash&rdquo;,
                &ldquo;Computer Science&rdquo;, &ldquo;ICCR&rdquo;, or
                &ldquo;EMGS&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {results.universities.length > 0 && (
                <div className="cmd-group">
                  <p className="cmd-group-title">Universities</p>
                  {results.universities.map((u) => (
                    <Link
                      key={u.slug}
                      href={`/universities/${u.slug}`}
                      className="cmd-item"
                      onClick={onClose}
                    >
                      <div>
                        <strong>{u.name}</strong>
                        <span>
                          {u.city}, {u.country} · {u.type}
                        </span>
                      </div>
                      <ArrowUpRightIcon size={15} />
                    </Link>
                  ))}
                </div>
              )}

              {results.courses.length > 0 && (
                <div className="cmd-group">
                  <p className="cmd-group-title">Courses</p>
                  {results.courses.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/courses/${c.slug}`}
                      className="cmd-item"
                      onClick={onClose}
                    >
                      <div>
                        <strong>{c.title}</strong>
                        <span>
                          {c.level} · {c.city}, {c.country}
                        </span>
                      </div>
                      <ArrowUpRightIcon size={15} />
                    </Link>
                  ))}
                </div>
              )}

              {results.scholarships.length > 0 && (
                <div className="cmd-group">
                  <p className="cmd-group-title">Scholarships</p>
                  {results.scholarships.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/scholarships/${s.slug}`}
                      className="cmd-item"
                      onClick={onClose}
                    >
                      <div>
                        <strong>{s.name}</strong>
                        <span>
                          {s.country} · {s.category}
                        </span>
                      </div>
                      <ArrowUpRightIcon size={15} />
                    </Link>
                  ))}
                </div>
              )}

              {results.resources.length > 0 && (
                <div className="cmd-group">
                  <p className="cmd-group-title">Guides</p>
                  {results.resources.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/resources/${r.slug}`}
                      className="cmd-item"
                      onClick={onClose}
                    >
                      <div>
                        <strong>{r.title}</strong>
                        <span>
                          {r.category} · {r.readTime}
                        </span>
                      </div>
                      <ArrowUpRightIcon size={15} />
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="cmd-footer">
          <span>
            {results.total} total {results.total === 1 ? "result" : "results"}
          </span>
          <button type="button" className="text-link" onClick={goToFullSearch}>
            Open full search results <ArrowUpRightIcon size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
