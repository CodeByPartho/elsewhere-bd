import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon } from "@/components/Icons";
import { caseWalkthroughs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pathway Case Studies — Bangladesh Applicants",
  description:
    "How HSC Science, HSC Business, A-Level, and Bachelor's graduates from Bangladesh evaluate India and Malaysia study routes.",
};

export default function StoriesPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Pathway Case Studies" }]} />

      <header className="page-header">
        <p className="eyebrow">Application Case Studies</p>
        <h1>
          How Bangladeshi students choose between <em>India &amp; Malaysia.</em>
        </h1>
        <p className="lead">
          Four representative academic scenarios showing how HSC, A-Level, and
          university graduates weigh tuition ceilings, intake timing, and
          scholarship windows.
        </p>
      </header>

      <div className="grid-2">
        {caseWalkthroughs.map((item, idx) => (
          <article className="surface-card" key={item.id}>
            <div className="card-top">
              <span className="eyebrow">Case 0{idx + 1}</span>
              <span className="pill pill--lime">{item.destination}</span>
            </div>
            <h2 className="card-title" style={{ fontSize: "1.3rem" }}>
              {item.pathway}
            </h2>
            <dl className="spec-grid" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <dt>Academic Profile</dt>
                <dd style={{ fontWeight: 500 }}>{item.background}</dd>
              </div>
              <div>
                <dt>Core Decision</dt>
                <dd style={{ fontWeight: 500 }}>{item.challenge}</dd>
              </div>
              <div>
                <dt>Evaluation Approach</dt>
                <dd style={{ fontWeight: 500 }}>{item.approach}</dd>
              </div>
              <div>
                <dt>Key Takeaway</dt>
                <dd style={{ color: "var(--accent)" }}>{item.keyTakeaway}</dd>
              </div>
            </dl>
            <div className="card-footer">
              <Link
                className="text-link"
                href={`/book-consultation?topic=${encodeURIComponent(item.pathway)}`}
              >
                Discuss a similar pathway <ArrowUpRightIcon size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
