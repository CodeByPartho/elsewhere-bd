import Link from "next/link";
import HeroFinder from "@/components/HeroFinder";
import Reveal from "@/components/Reveal";
import SaveButton from "@/components/SaveButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalculatorIcon,
  ExternalLinkIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import {
  courses,
  destinations,
  formatCourseTuition,
  getUniversity,
  resources,
  scholarships,
  studentJourney,
  universities,
} from "@/lib/content";

export default function HomePage() {
  const featuredCourses = [
    courses.find((c) => c.slug === "btech-cse-ai-vit-vellore")!,
    courses.find((c) => c.slug === "bcs-monash-malaysia")!,
    courses.find((c) => c.slug === "bba-honours-christ-university")!,
    courses.find((c) => c.slug === "bcs-cybersecurity-apu-malaysia")!,
    courses.find((c) => c.slug === "bcs-software-engineering-um")!,
    courses.find((c) => c.slug === "btech-cse-kiit-university")!,
  ].filter(Boolean);

  const featuredScholarships = [
    scholarships.find((s) => s.slug === "iccr-suborno-jayanti-bangladesh")!,
    scholarships.find((s) => s.slug === "malaysia-international-scholarship-mis")!,
    scholarships.find((s) => s.slug === "monash-malaysia-high-achiever-award")!,
  ].filter(Boolean);

  return (
    <main>
      {/* HERO */}
      <section className="hero-section wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Dhaka International Education Advisory</p>
            <h1>
              Study in India &amp; Malaysia with <em>verified clarity.</em>
            </h1>
            <p className="hero-intro">
              Compare 100 accredited universities, 60 undergraduate &amp;
              postgraduate programs, official ICCR &amp; Malaysian scholarships,
              and realistic BDT budgets built for students applying from
              Bangladesh.
            </p>
            <div className="actions-row" style={{ marginTop: 0 }}>
              <Link className="button button-dark" href="/universities">
                <span>Browse 100 Universities</span>
                <ArrowUpRightIcon size={16} />
              </Link>
              <Link className="button button-outline" href="/tools/budget-calculator">
                <CalculatorIcon size={15} />
                <span>BDT Cost Calculator</span>
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{universities.length}</strong>
                <span>Verified universities</span>
              </div>
              <div className="hero-stat">
                <strong>{courses.length}</strong>
                <span>Indexed programs</span>
              </div>
              <div className="hero-stat">
                <strong>{scholarships.length}</strong>
                <span>Official scholarships</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-campus.jpg"
              alt="International university students collaborating outdoors on campus"
            />
            <div className="hero-visual__overlay">
              <div>
                <strong>Direct Official Sources</strong>
                <span>Every institution links directly to its accredited portal</span>
              </div>
              <span className="verified-chip">
                <ShieldCheckIcon size={14} /> 100% Verified
              </span>
            </div>
          </div>
        </div>

        <HeroFinder />
      </section>

      {/* DESTINATIONS */}
      <section className="section section--alt">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Destinations</p>
              <h2>
                Two high-value corridors from <em>Bangladesh.</em>
              </h2>
            </div>
            <Link className="text-link" href="/destinations">
              Compare India vs. Malaysia <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="destination-grid">
            {destinations.map((dest) => {
              const uniCount = universities.filter(
                (u) => u.country === dest.country
              ).length;
              const courseCount = courses.filter(
                (c) => c.country === dest.country
              ).length;

              return (
                <Reveal key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="destination-card"
                  >
                    <div className="destination-card__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={dest.image} alt={dest.imageAlt} />
                      <span className="destination-card__badge">
                        {uniCount} Verified Universities · {courseCount} Courses
                      </span>
                    </div>
                    <div className="destination-card__body">
                      <h3>{dest.name}</h3>
                      <p className="card-desc">{dest.intro}</p>
                      <dl className="destination-card__metrics">
                        <div>
                          <dt>Main Intakes</dt>
                          <dd>{dest.mainIntakes}</dd>
                        </div>
                        <div>
                          <dt>Living Estimate</dt>
                          <dd>{dest.livingEstimate}</dd>
                        </div>
                      </dl>
                      <div className="card-footer">
                        <span className="text-link">
                          Explore {dest.country} guide <ArrowUpRightIcon size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Popular Programs</p>
            <h2>
              Shortlist &amp; compare real <em>degree tracks.</em>
            </h2>
          </div>
          <Link className="text-link" href="/courses">
            Open Course Finder ({courses.length}) <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className="grid-3">
          {featuredCourses.map((course) => {
            const uni = getUniversity(course.universitySlug);
            return (
              <Reveal key={course.slug}>
                <article className="surface-card surface-card--interactive">
                  <div className="card-top">
                    <span className="pill pill--accent">{course.level}</span>
                    <SaveButton
                      type="course"
                      slug={course.slug}
                      label={course.title}
                    />
                  </div>
                  <h3 className="card-title">
                    <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                  </h3>
                  <p className="card-sub">
                    <MapPinIcon size={14} />
                    {uni ? (
                      <Link href={`/universities/${uni.slug}`}>
                        {uni.shortName} · {course.city}, {course.country}
                      </Link>
                    ) : (
                      `${course.city}, ${course.country}`
                    )}
                  </p>
                  <dl className="spec-grid">
                    <div>
                      <dt>Duration</dt>
                      <dd>{course.duration}</dd>
                    </div>
                    <div>
                      <dt>Indicative Tuition</dt>
                      <dd>{formatCourseTuition(course.annualTuition, "bdt")}</dd>
                    </div>
                    <div>
                      <dt>Local Currency</dt>
                      <dd>{formatCourseTuition(course.annualTuition, "local")}</dd>
                    </div>
                    <div>
                      <dt>Intakes</dt>
                      <dd>{course.intake.slice(0, 2).join(", ")}</dd>
                    </div>
                  </dl>
                  <div className="card-footer">
                    <Link className="text-link" href={`/courses/${course.slug}`}>
                      Program details <ArrowUpRightIcon size={14} />
                    </Link>
                    {uni && (
                      <a
                        className="text-link"
                        href={uni.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                      >
                        Official site <ExternalLinkIcon size={13} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 6-STAGE STUDENT JOURNEY */}
      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="dark-panel">
          <div className="journey-split">
            <div>
              <p className="eyebrow">Application Roadmap</p>
              <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", margin: "0.5rem 0 0.9rem" }}>
                From HSC or A-Levels to <em>campus arrival.</em>
              </h2>
              <p style={{ maxWidth: "360px", marginBottom: "1.4rem" }}>
                Every stage links directly to the verified portals, checklists,
                and cost tools you need—whether filing for an Indian IVAC
                Student Visa or a Malaysian EMGS eVAL.
              </p>
              <Link className="button button-light" href="/student-journey">
                Explore all 6 stages <ArrowRightIcon size={15} />
              </Link>
            </div>

            <div className="journey-steps">
              {studentJourney.map((step) => (
                <Link
                  href={`/student-journey/${step.slug}`}
                  key={step.slug}
                  className="journey-step-row"
                >
                  <span className="journey-step-num">{step.number}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <small>{step.summary}</small>
                  </div>
                  <ArrowUpRightIcon size={16} style={{ color: "var(--lime)" }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCHOLARSHIPS & RESOURCES */}
      <section className="section section--alt">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Scholarships &amp; Funding</p>
              <h2>
                Verified government &amp; <em>merit awards.</em>
              </h2>
            </div>
            <Link className="text-link" href="/scholarships">
              View all {scholarships.length} scholarships <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredScholarships.map((award) => (
              <article
                className="surface-card surface-card--interactive"
                key={award.slug}
              >
                <div className="card-top">
                  <span className="pill pill--lime">{award.category}</span>
                  <span className="pill">{award.country}</span>
                </div>
                <h3 className="card-title">
                  <Link href={`/scholarships/${award.slug}`}>{award.name}</Link>
                </h3>
                <p className="card-sub">{award.provider}</p>
                <p className="card-desc">{award.coverage}</p>
                <div className="card-footer">
                  <Link className="text-link" href={`/scholarships/${award.slug}`}>
                    Eligibility &amp; timeline <ArrowUpRightIcon size={14} />
                  </Link>
                  <a
                    className="text-link"
                    href={award.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                  >
                    Official portal <ExternalLinkIcon size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: "3.2rem" }}>
            <div>
              <p className="eyebrow">Essential Reading</p>
              <h2>
                Practical guides for <em>Bangladeshi families.</em>
              </h2>
            </div>
            <Link className="text-link" href="/resources">
              All {resources.length} guides <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {resources.slice(0, 4).map((guide) => (
              <article
                className="surface-card surface-card--interactive"
                key={guide.slug}
              >
                <p className="eyebrow" style={{ marginBottom: "0.45rem" }}>
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="card-title" style={{ fontSize: "1.04rem" }}>
                  <Link href={`/resources/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p className="card-desc" style={{ fontSize: "0.84rem" }}>
                  {guide.summary}
                </p>
                <div className="card-footer">
                  <Link className="text-link" href={`/resources/${guide.slug}`}>
                    Read guide <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section wrap">
        <div className="cta-band">
          <div>
            <p className="eyebrow">Banani Office &amp; Online Advisory</p>
            <h2>
              Bring your shortlist to a free <em>profile review.</em>
            </h2>
            <p>
              Speak with a Dhaka-based advisor about HSC/A-Level eligibility,
              SAARC &amp; Malaysian merit waivers, and realistic total budgets.
            </p>
          </div>
          <div className="actions-row" style={{ marginTop: 0 }}>
            <Link className="button button-dark" href="/book-consultation">
              Book Consultation <ArrowUpRightIcon size={16} />
            </Link>
            <Link className="button button-outline" href="/saved">
              Open Saved Shortlist
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
