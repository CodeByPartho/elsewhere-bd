import Link from "next/link";
import Reveal from "@/components/Reveal";
import DemoNotice from "@/components/DemoNotice";
import SaveButton from "@/components/SaveButton";
import {
  courses,
  destinations,
  formatTuition,
  getUniversity,
  resources,
  scholarships,
  studentJourney,
  universities,
} from "@/lib/content";

export default function HomePage() {
  const featuredCourses = [courses[1], courses[5], courses[3], courses[9]];

  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="blue-dot" /> Study-abroad guidance for Bangladesh
          </p>
          <h1>
            Your next chapter starts <em>somewhere new.</em>
          </h1>
          <p className="hero-intro">
            Explore study options in India and Malaysia with clear guidance,
            searchable demo catalogues, and step-by-step planning tools built
            for students in Bangladesh.
          </p>

          <form className="hero-search" action="/search" method="GET" role="search">
            <label htmlFor="home-search" className="sr-only">
              Search courses, universities, scholarships, resources, or events
            </label>
            <input
              id="home-search"
              name="q"
              type="search"
              placeholder="Search courses, universities, scholarships, or guides…"
            />
            <button type="submit" className="button button-dark">
              Search <span aria-hidden="true">↗</span>
            </button>
          </form>

          <div className="hero-actions">
            <Link className="button button-dark" href="/courses">
              Explore courses <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/book-consultation">
              Talk to an advisor →
            </Link>
          </div>
        </div>

        <div className="hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-campus.jpg"
            alt="Students spending time together on campus"
          />
          <span className="photo-tag">Your plans, your pace.</span>
        </div>
      </section>

      <section className="quick-links wrap" aria-label="Explore the site">
        <Link href="/courses">
          <span>01 · {courses.length} demo listings</span>
          <strong>Find a course</strong>
          <b aria-hidden="true">↗</b>
        </Link>
        <Link href="/universities">
          <span>02 · {universities.length} demo profiles</span>
          <strong>Explore universities</strong>
          <b aria-hidden="true">↗</b>
        </Link>
        <Link href="/scholarships">
          <span>03 · {scholarships.length} demo awards</span>
          <strong>Search scholarships</strong>
          <b aria-hidden="true">↗</b>
        </Link>
        <Link href="/book-consultation">
          <span>04 · Free planning chat</span>
          <strong>Book a consultation</strong>
          <b aria-hidden="true">↗</b>
        </Link>
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Two destinations to explore</p>
            <h2>
              Where could your next chapter <em>take you?</em>
            </h2>
          </div>
          <p>
            Start with a destination, then explore courses, institutions,
            scholarships, and next steps.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <Reveal key={destination.slug}>
              <Link
                className={`destination-card card-${index + 1}`}
                href={`/destinations/${destination.slug}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={destination.image} alt={destination.imageAlt} />
                <span className="round-arrow" aria-hidden="true">
                  ↗
                </span>
                <div className="destination-caption">
                  <span className="eyebrow">
                    Destination guide · {destination.code}
                  </span>
                  <h3>{destination.country}</h3>
                  <p>{destination.intro}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Course discovery preview</p>
            <h2>
              Sample courses you can <em>filter &amp; save.</em>
            </h2>
          </div>
          <Link className="text-link" href="/courses">
            Open full Course Finder ({courses.length}) →
          </Link>
        </div>

        <DemoNotice
          compact
          message="Featured courses below are illustrative demo listings for testing search, save, and comparison flows."
        />

        <div className="course-grid" style={{ marginTop: "1.2rem" }}>
          {featuredCourses.map((course) => {
            const university = getUniversity(course.universitySlug);
            return (
              <Reveal key={course.slug}>
                <article className="course-card">
                  <div className="card-top-row">
                    <p className="eyebrow">
                      {course.country} · {course.city}
                    </p>
                    <SaveButton
                      type="course"
                      slug={course.slug}
                      label={course.title}
                    />
                  </div>
                  <h3>
                    <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                  </h3>
                  <p className="card-subtitle">
                    {university ? (
                      <Link href={`/universities/${university.slug}`}>
                        {university.name}
                      </Link>
                    ) : (
                      "Demo institution"
                    )}
                  </p>
                  <div className="tag-row">
                    <span className="pill">{course.subject}</span>
                    <span className="pill">{course.level}</span>
                    <span className="pill">{course.duration}</span>
                  </div>
                  <p className="card-meta">
                    Demo tuition: {formatTuition(course.demoTuition)}
                  </p>
                  <Link className="text-link" href={`/courses/${course.slug}`}>
                    Explore course <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section wrap">
        <div className="journey-panel">
          <div className="journey-intro">
            <p className="eyebrow">A clearer way forward</p>
            <h2>
              Big plan.
              <br />
              <em>Clear steps.</em>
            </h2>
            <p>
              Follow the six-stage study-abroad journey from your first
              questions through pre-departure preparation.
            </p>
            <Link className="button button-light" href="/student-journey">
              See the student journey →
            </Link>
          </div>
          <div className="journey-list">
            {studentJourney.map((step) => (
              <Link href={`/student-journey/${step.slug}`} key={step.slug}>
                <span>{step.number}</span>
                <strong>{step.title}</strong>
                <b aria-hidden="true">↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Reveal>
          <div className="resource-panel">
            <div>
              <p className="eyebrow">
                Student resource hub · {resources.length} planning guides
              </p>
              <h2>
                Good questions deserve <em>clear answers.</em>
              </h2>
              <p>
                Explore checklists for comparing courses, researching
                universities, building a study budget, and preparing documents
                from Bangladesh.
              </p>
            </div>
            <Link className="button button-dark" href="/resources">
              Explore resources <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="section wrap">
        <div className="consult-panel">
          <div>
            <p className="eyebrow">No pressure. Just a conversation.</p>
            <h2>
              Let’s figure out your <em>next move.</em>
            </h2>
            <p>
              Bring your early-stage questions or saved shortlist. We’ll help
              you compare confirmed pathways in India and Malaysia.
            </p>
          </div>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <Link className="button button-light" href="/book-consultation">
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="text-link"
              href="/saved"
              style={{ color: "#ffffff" }}
            >
              Open Saved &amp; Compare →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
