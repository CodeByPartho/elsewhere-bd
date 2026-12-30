import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import DemoNotice from "@/components/DemoNotice";
import Reveal from "@/components/Reveal";
import { courses, destinations, scholarships, universities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Study Destinations",
  description:
    "Compare studying in India and Malaysia from Bangladesh — demo courses, institutions, and planning guides.",
};

export default function DestinationsPage() {
  return (
    <main className="wrap">
      <Breadcrumbs items={[{ label: "Destinations" }]} />

      <section className="page-hero">
        <p className="eyebrow">Two destinations to explore</p>
        <h1>
          Compare <em>India</em> and <em>Malaysia.</em>
        </h1>
        <p className="hero-intro">
          Start with a destination hub to explore popular subjects, demo
          universities, sample courses, funding notes, and practical next steps
          for students applying from Bangladesh.
        </p>
        <DemoNotice compact />
      </section>

      <section className="section">
        <div className="destination-grid">
          {destinations.map((dest, index) => {
            const uniCount = universities.filter(
              (u) => u.country === dest.country
            ).length;
            const courseCount = courses.filter(
              (c) => c.country === dest.country
            ).length;
            const awardCount = scholarships.filter(
              (s) => s.country === dest.country || s.country === "Both"
            ).length;

            return (
              <Reveal key={dest.slug}>
                <div className={index === 1 ? "card-2" : ""}>
                  <Link
                    className="destination-card"
                    href={`/destinations/${dest.slug}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dest.image} alt={dest.imageAlt} />
                    <span className="round-arrow" aria-hidden="true">
                      ↗
                    </span>
                    <div className="destination-caption">
                      <span className="eyebrow">
                        Destination guide · {dest.code}
                      </span>
                      <h3>{dest.country}</h3>
                      <p>{dest.intro}</p>
                    </div>
                  </Link>

                  <div className="content-card" style={{ marginTop: "0.9rem" }}>
                    <div className="tag-row" style={{ marginTop: 0 }}>
                      <span className="pill">{uniCount} demo institutions</span>
                      <span className="pill">{courseCount} demo courses</span>
                      <span className="pill">{awardCount} demo awards</span>
                    </div>
                    <p className="muted-text">{dest.planningNote}</p>
                    <Link
                      className="text-link"
                      href={`/destinations/${dest.slug}`}
                    >
                      Open {dest.country} guide ↗
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
