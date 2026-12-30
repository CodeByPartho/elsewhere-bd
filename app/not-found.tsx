import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap page-hero">
      <p className="eyebrow">404 · Page not found</p>
      <h1>
        We couldn’t find that <em>page.</em>
      </h1>
      <p className="hero-intro">
        The link may have moved or the listing may not exist in the demo
        library yet. Try searching the site or exploring our main sections.
      </p>
      <div className="hero-actions">
        <Link className="button button-dark" href="/">
          Back to home <span aria-hidden="true">↗</span>
        </Link>
        <Link className="button button-outline" href="/courses">
          Course finder
        </Link>
        <Link className="text-link" href="/search">
          Search everything →
        </Link>
      </div>
    </main>
  );
}
