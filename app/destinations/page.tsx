import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowUpRightIcon, CalculatorIcon } from "@/components/Icons";
import { courses, destinations, scholarships, universities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Compare Study Destinations — India vs. Malaysia",
  description:
    "Side-by-side comparison of studying in India and Malaysia from Bangladesh across tuition, intakes, visas, and 100 verified universities.",
};

export default function DestinationsPage() {
  return (
    <main className="wrap" style={{ paddingBottom: "4.5rem" }}>
      <Breadcrumbs items={[{ label: "Destinations" }]} />

      <header className="page-header">
        <p className="eyebrow">Destination Comparison</p>
        <h1>
          Compare <em>India</em> and <em>Malaysia</em> side-by-side.
        </h1>
        <p className="lead">
          Both countries offer English-medium degrees within a 1-to-4-hour
          flight from Dhaka—with distinct strengths in public research fees,
          UK/Australian branch campuses, intakes, and visa workflows.
        </p>
      </header>

      <div className="destination-grid" style={{ marginBottom: "2.5rem" }}>
        {destinations.map((dest) => {
          const uniCount = universities.filter(
            (u) => u.country === dest.country
          ).length;
          const courseCount = courses.filter(
            (c) => c.country === dest.country
          ).length;
          const awardCount = scholarships.filter(
            (s) => s.country === dest.country
          ).length;

          return (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="destination-card"
            >
              <div className="destination-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dest.image} alt={dest.imageAlt} />
                <span className="destination-card__badge">
                  {uniCount} Universities · {courseCount} Courses · {awardCount}{" "}
                  Scholarships
                </span>
              </div>
              <div className="destination-card__body">
                <h2>{dest.name}</h2>
                <p className="card-desc">{dest.intro}</p>
                <dl className="destination-card__metrics">
                  <div>
                    <dt>Main Intakes</dt>
                    <dd>{dest.mainIntakes}</dd>
                  </div>
                  <div>
                    <dt>Visa Route</dt>
                    <dd>{dest.visaRoute}</dd>
                  </div>
                </dl>
                <div className="card-footer">
                  <span className="text-link">
                    Open {dest.country} destination guide{" "}
                    <ArrowUpRightIcon size={15} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="table-swipe-hint">
        Swipe table horizontally to compare India &amp; Malaysia →
      </p>
      <section className="table-scroll">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Comparison Factor</th>
              <th>India (50 Verified Universities)</th>
              <th>Malaysia (50 Verified Universities)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Flight from Dhaka</th>
              <td>~1 hr to Kolkata; ~2.5–3 hrs to Delhi, Chennai, Bengaluru</td>
              <td>~3.5–4 hrs direct to Kuala Lumpur (KLIA)</td>
            </tr>
            <tr>
              <th>Primary Intakes</th>
              <td>July / August (annual academic cycle)</td>
              <td>February, May, September / October (flexible private intakes)</td>
            </tr>
            <tr>
              <th>HSC Direct Entry</th>
              <td>Direct Year 1 across most public &amp; private universities</td>
              <td>Direct Year 1 at public &amp; most private unis; Foundation option for O-Levels / UK branch campuses</td>
            </tr>
            <tr>
              <th>English Requirement</th>
              <td>Often waived or assessed by interview; IELTS occasionally requested</td>
              <td>IELTS 5.0–6.5 depending on level/branch campus (or IEP bridge)</td>
            </tr>
            <tr>
              <th>Key Government Aid</th>
              <td>ICCR Suborno Jayanti (Bangladesh), Study in India fee waivers</td>
              <td>Malaysia International Scholarship (MIS), MTCP (Postgraduate)</td>
            </tr>
            <tr>
              <th>Student Visa Pipeline</th>
              <td>Indian S-Visa via IVAC Bangladesh + e-FRRO on arrival</td>
              <td>EMGS eVAL (4–8 weeks) + Single Entry Visa (SEV)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className="actions-row" style={{ marginTop: "1.8rem" }}>
        <Link className="button button-dark" href="/tools/budget-calculator">
          <CalculatorIcon size={15} /> Compare Costs in BDT Calculator
        </Link>
        <Link className="button button-outline" href="/book-consultation">
          Talk through both destinations <ArrowUpRightIcon size={15} />
        </Link>
      </div>
    </main>
  );
}
