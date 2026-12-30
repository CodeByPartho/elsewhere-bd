import Link from "next/link";
import { SITE_CONFIG } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Link className="brand" href="/">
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
            <p className="footer-copy">
              Independent study-abroad advisory in Dhaka helping Bangladeshi
              students research, compare, and apply to accredited universities
              in India and Malaysia.
            </p>
            <div className="footer-contact-meta">
              <p>{SITE_CONFIG.office}</p>
              <p>
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a> ·{" "}
                <span>{SITE_CONFIG.hours}</span>
              </p>
            </div>
          </div>

          <div className="footer-columns">
            <div>
              <p className="eyebrow">Explore</p>
              <div className="footer-col-links">
                <Link href="/destinations">India &amp; Malaysia</Link>
                <Link href="/destinations/india">Study in India (50)</Link>
                <Link href="/destinations/malaysia">Study in Malaysia (50)</Link>
                <Link href="/universities">100 University Directory</Link>
                <Link href="/courses">Course Finder (60)</Link>
                <Link href="/scholarships">Scholarships (14)</Link>
              </div>
            </div>

            <div>
              <p className="eyebrow">Tools &amp; Guidance</p>
              <div className="footer-col-links">
                <Link href="/tools/budget-calculator">BDT Budget Calculator</Link>
                <Link href="/student-journey">6-Stage Student Journey</Link>
                <Link href="/services">Advisory Services</Link>
                <Link href="/resources">Visa &amp; Planning Guides</Link>
                <Link href="/events">2027 Info Sessions</Link>
                <Link href="/saved">Saved &amp; Compare</Link>
              </div>
            </div>

            <div>
              <p className="eyebrow">Advisory</p>
              <div className="footer-col-links">
                <Link href="/about">About Overseas Mentor</Link>
                <Link href="/stories">Pathway Case Studies</Link>
                <Link href="/book-consultation">Book Consultation</Link>
                <Link href="/contact">Contact Desk</Link>
                <Link href="/search">Site-Wide Search</Link>
                <Link href="/privacy">Privacy Policy</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.</span>
          <span>
            Directory links verified against official university portals (Dec 2026). Confirm latest tuition &amp; entry deadlines directly with each institution.
          </span>
        </div>
      </div>
    </footer>
  );
}
