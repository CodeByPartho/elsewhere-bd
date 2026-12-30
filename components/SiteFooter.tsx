import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link className="brand" href="/">
            elsewhere<span>.</span>
          </Link>
          <p className="footer-copy">
            Study-abroad guidance for students in Bangladesh exploring India and
            Malaysia. Built as a structured starter ready for verified listings.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <p className="eyebrow">Explore</p>
            <div className="footer-col-links">
              <Link href="/destinations">Destinations</Link>
              <Link href="/destinations/india">Study in India</Link>
              <Link href="/destinations/malaysia">Study in Malaysia</Link>
              <Link href="/courses">Course finder</Link>
              <Link href="/universities">University directory</Link>
              <Link href="/scholarships">Scholarships</Link>
            </div>
          </div>

          <div>
            <p className="eyebrow">Student support</p>
            <div className="footer-col-links">
              <Link href="/student-journey">Student journey</Link>
              <Link href="/services">Student services</Link>
              <Link href="/resources">Resource hub</Link>
              <Link href="/events">Events</Link>
              <Link href="/stories">Student stories</Link>
              <Link href="/saved">Saved &amp; compare</Link>
            </div>
          </div>

          <div>
            <p className="eyebrow">Consultancy</p>
            <div className="footer-col-links">
              <Link href="/about">About us</Link>
              <Link href="/book-consultation">Book a consultation</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/search">Site-wide search</Link>
              <Link href="/privacy">Privacy policy</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Elsewhere Bangladesh (Demo Starter)</span>
        <span>
          All demo courses, universities, scholarships, costs, and events must
          be replaced with verified data before launch.
        </span>
      </div>
    </footer>
  );
}
