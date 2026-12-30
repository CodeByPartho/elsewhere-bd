"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteNavigation } from "@/lib/content";
import { useShortlist } from "@/lib/shortlist";
import CommandSearch from "@/components/CommandSearch";
import {
  ArrowUpRightIcon,
  BookmarkIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/Icons";

export default function SiteHeader() {
  const pathname = usePathname();
  const { totalSaved } = useShortlist();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else if (!searchOpen) {
      document.body.style.overflow = "";
    }
    return () => {
      if (!searchOpen) document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setOpenMenu(null);
        setMobileOpen(false);
      } else if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="wrap site-header__inner">
          <Link className="brand" href="/" aria-label="Overseas Mentor home">
            <span className="brand-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect width="24" height="24" rx="6" fill="#111C1A" />
                <path
                  d="M7 12h10M12 7l5 5-5 5"
                  stroke="#C9E952"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="brand-text">
              Overseas Mentor<span>.</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            {siteNavigation.map((group) =>
              group.children.length > 0 ? (
                <div className="nav-group" key={group.label}>
                  <button
                    type="button"
                    className={`nav-trigger ${
                      openMenu === group.label ? "is-open" : ""
                    }`}
                    aria-expanded={openMenu === group.label}
                    onClick={() =>
                      setOpenMenu((prev) =>
                        prev === group.label ? null : group.label
                      )
                    }
                  >
                    <span>{group.label}</span>
                    <ChevronDownIcon size={14} className="nav-chevron" />
                  </button>

                  {openMenu === group.label && (
                    <div className="mega-menu" role="menu">
                      {group.children.map((item) => (
                        <Link
                          href={item.href}
                          key={item.href}
                          role="menuitem"
                          className={`mega-item ${
                            pathname === item.href ? "is-active" : ""
                          }`}
                        >
                          <div>
                            <strong>{item.label}</strong>
                            {"desc" in item && item.desc && (
                              <small>{item.desc}</small>
                            )}
                          </div>
                          <ArrowUpRightIcon size={14} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={group.href}
                  key={group.label}
                  className={pathname === group.href ? "is-active-link" : ""}
                >
                  {group.label}
                </Link>
              )
            )}
          </nav>

          <div className="header-utilities">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search (Ctrl+K)"
            >
              <SearchIcon size={15} />
              <span className="search-trigger__text">Search</span>
              <kbd className="kbd">⌘K</kbd>
            </button>

            <Link
              href="/saved"
              className={`util-link ${totalSaved > 0 ? "util-link--has-items" : ""}`}
              aria-label={`Saved shortlist (${totalSaved} items)`}
            >
              <BookmarkIcon size={15} filled={totalSaved > 0} />
              <span className="util-link__label">Saved</span>
              {totalSaved > 0 && <span className="saved-count">{totalSaved}</span>}
            </Link>

            <Link className="button button-dark nav-cta" href="/book-consultation">
              <span>Book Consultation</span>
              <ArrowUpRightIcon size={15} />
            </Link>

            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            <div className="wrap mobile-drawer__inner">
              <div className="mobile-drawer__top-actions">
                <Link
                  className="button button-dark mobile-drawer__cta"
                  href="/book-consultation"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Free Consultation <ArrowUpRightIcon size={15} />
                </Link>
                <div className="mobile-drawer__quick-row">
                  <button
                    type="button"
                    className="button button-outline button-sm"
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                  >
                    <SearchIcon size={14} /> Quick Search
                  </button>
                  <Link
                    className="button button-outline button-sm"
                    href="/saved"
                    onClick={() => setMobileOpen(false)}
                  >
                    <BookmarkIcon size={14} filled={totalSaved > 0} /> Saved ({totalSaved})
                  </Link>
                </div>
              </div>

              {siteNavigation.map((group) => (
                <div className="mobile-drawer__group" key={group.label}>
                  {group.children.length > 0 ? (
                    <>
                      <p className="eyebrow">{group.label}</p>
                      <div className="mobile-drawer__links">
                        {group.children.map((item) => (
                          <Link
                            href={item.href}
                            key={item.href}
                            className={pathname === item.href ? "is-active" : ""}
                            onClick={() => setMobileOpen(false)}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRightIcon size={14} />
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="mobile-drawer__links">
                      <Link
                        href={group.href}
                        className={pathname === group.href ? "is-active" : ""}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{group.label}</span>
                        <ArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
