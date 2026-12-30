"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { demoMode, siteNavigation } from "@/lib/content";
import { useShortlist } from "@/lib/shortlist";

export default function SiteHeader() {
  const pathname = usePathname();
  const { totalSaved } = useShortlist();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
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
      {demoMode.enabled && (
        <div className="top-demo-bar" role="region" aria-label="Demo site notice">
          <div className="wrap top-demo-bar__inner">
            <span>
              <strong>Demo mode:</strong> {demoMode.label}
            </span>
            <Link href="/about">Learn about replacing demo data →</Link>
          </div>
        </div>
      )}

      <header className="site-header wrap" ref={headerRef}>
        <Link className="brand" href="/" aria-label="Elsewhere Bangladesh home">
          elsewhere<span>.</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {siteNavigation.map((group) =>
            group.children.length > 0 ? (
              <div className="nav-group" key={group.label}>
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={openMenu === group.label}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === group.label ? null : group.label
                    )
                  }
                >
                  {group.label} <span aria-hidden="true">⌄</span>
                </button>

                {openMenu === group.label && (
                  <div className="mega-menu" role="menu">
                    {group.children.map((item) => (
                      <Link
                        href={item.href}
                        key={item.href}
                        role="menuitem"
                        className={pathname === item.href ? "is-active" : ""}
                      >
                        {item.label}
                        <span aria-hidden="true">↗</span>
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
          <Link
            href="/search"
            className="util-link"
            aria-label="Search site"
            title="Search site"
          >
            Search
          </Link>
          <Link href="/saved" className="util-link util-link--saved">
            Saved
            {totalSaved > 0 && (
              <span className="saved-count" aria-label={`${totalSaved} saved items`}>
                {totalSaved}
              </span>
            )}
          </Link>
          <Link className="button button-dark nav-cta" href="/book-consultation">
            Book a consultation <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? "Close ✕" : "Menu ☰"}
          </button>
        </div>

        {mobileOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            {siteNavigation.map((group) => (
              <div className="mobile-drawer__group" key={group.label}>
                {group.children.length > 0 ? (
                  <>
                    <p className="eyebrow">{group.label}</p>
                    <div className="mobile-drawer__links">
                      {group.children.map((item) => (
                        <Link href={item.href} key={item.href}>
                          {item.label} <span>↗</span>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="mobile-drawer__links">
                    <Link href={group.href}>
                      {group.label} <span>↗</span>
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <div className="mobile-drawer__actions">
              <Link className="button button-light" href="/search">
                Site search
              </Link>
              <Link className="button button-light" href="/saved">
                Saved &amp; Compare ({totalSaved})
              </Link>
              <Link className="button button-dark" href="/book-consultation">
                Book a consultation ↗
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
