import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingBlock: "5rem" }}>
      <div className="empty-state">
        <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>
          404 · Not Found
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
          We couldn&apos;t find that <em>page.</em>
        </h1>
        <p>
          The URL may have changed or been mistyped. Explore all 100 verified
          universities, 60 programs, or search the full directory below.
        </p>
        <div className="actions-row" style={{ justifyContent: "center" }}>
          <Link className="button button-dark" href="/">
            Return Home <ArrowUpRightIcon size={15} />
          </Link>
          <Link className="button button-outline" href="/universities">
            100 Universities
          </Link>
          <Link className="button button-outline" href="/courses">
            Course Finder
          </Link>
        </div>
      </div>
    </main>
  );
}
