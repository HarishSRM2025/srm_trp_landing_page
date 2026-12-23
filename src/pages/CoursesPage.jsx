import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses.js';

const filters = [
  { id: 'ALL', label: 'All Programs' },
  { id: 'UG', label: 'Undergraduate (B.E. / B.Tech.)' },
  { id: 'PG', label: 'Postgraduate (M.E. / MBA)' },
  { id: 'PHD', label: 'Ph.D. / M.S (Research)' },
];

export default function CoursesPage() {
  const [level, setLevel] = useState('ALL');
  const [query, setQuery] = useState('');

  const ugCount = courses.filter((c) => c.level === 'UG').length;
  const pgCount = courses.filter((c) => c.level === 'PG').length;
  const phdCount = courses.filter((c) => c.level === 'PHD').length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesLevel = level === 'ALL' || course.level === level;
      if (!matchesLevel) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortTitle.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.degree.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.department.toLowerCase().includes(q)
      );
    });
  }, [level, query]);

  return (
    <>
      <section className="courses-hero courses-hero-has-image">
        <div
          className="courses-hero-bg"
          style={{
            backgroundImage: "url('/images/trp-campus/srm-trp-campus-aerial.webp')",
          }}
          aria-hidden="true"
        />
        <div className="courses-hero-scrim" aria-hidden="true" />
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="courses-hero-inner">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              SRM TRP Engineering College, Tiruchirappalli
            </div>
            <h1>
              Explore Our <em>Academic Programs</em>
            </h1>
            <p>
              Discover undergraduate, postgraduate, and research degrees built
              for global careers. Select any program to explore its full
              description, curriculum, eligibility criteria, and career scope.
            </p>

            <div className="courses-hero-stats">
              <div className="courses-hero-stat">
                <strong>{ugCount}</strong>
                <span>Undergraduate Degrees</span>
              </div>
              <div className="courses-hero-stat">
                <strong>{pgCount}</strong>
                <span>Postgraduate Programs</span>
              </div>
              <div className="courses-hero-stat">
                <strong>{phdCount}</strong>
                <span>Ph.D. / Research Tracks</span>
              </div>
              <div className="courses-hero-stat">
                <strong>English</strong>
                <span>Medium of Instruction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section courses-catalog-section">
        <div className="container">
          <div className="courses-toolbar">
            <div
              className="courses-filter-tabs"
              role="tablist"
              aria-label="Filter courses by program level"
            >
              {filters.map((item) => {
                const isActive = level === item.id;
                const count =
                  item.id === 'ALL'
                    ? courses.length
                    : item.id === 'UG'
                      ? ugCount
                      : item.id === 'PG'
                        ? pgCount
                        : phdCount;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`course-filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setLevel(item.id)}
                  >
                    <span>{item.label}</span>
                    <small>{count}</small>
                  </button>
                );
              })}
            </div>

            <div className="courses-search-box">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by course name or code..."
                aria-label="Search courses"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="courses-empty">
              <Sparkles size={26} />
              <h3>No matching programs found</h3>
              <p>
                Try clearing your search term or switching between undergraduate
                and postgraduate filters.
              </p>
              <button
                type="button"
                className="btn btn-outline-navy btn-sm"
                onClick={() => {
                  setLevel('ALL');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="courses-grid">
              {filtered.map((course) => {
                const Icon = course.icon;
                return (
                  <article
                    key={course.slug}
                    className={`course-card course-tone-${course.tone}`}
                  >
                    <div className="course-card-top">
                      <span className="course-card-icon" aria-hidden="true">
                        <Icon size={24} />
                      </span>
                      <div className="course-card-badges">
                        <span className="course-degree-badge">
                          {course.degree}
                        </span>
                        <span className="course-level-badge">
                          {course.levelLabel}
                        </span>
                      </div>
                    </div>

                    <h2>
                      <Link to={`/courses/${course.slug}`}>
                        {course.title}
                      </Link>
                    </h2>

                    <p className="course-card-summary">{course.summary}</p>

                    <div className="course-card-meta">
                      <span>
                        <Clock size={14} />
                        {course.duration}
                      </span>
                      <span>
                        <GraduationCap size={14} />
                        {course.code}
                      </span>
                    </div>

                    <div className="course-card-tags" aria-label="Included sections">
                      <span>Description</span>
                      <span>Eligibility</span>
                      <span>Scope</span>
                    </div>

                    <Link
                      to={`/courses/${course.slug}`}
                      className="course-card-link"
                    >
                      View Course Details
                      <ArrowRight size={15} />
                    </Link>
                  </article>
                );
              })}
            </div>
          )}

          <div className="steps-footer-cta courses-bottom-cta">
            <div>
              <h3>Need help choosing the right program?</h3>
              <p>
                Generate your SII Student ID and explore admission requirements,
                scholarships, and visa guidance on the official portal.
              </p>
            </div>
            <a
              href="https://studyinindia.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-white"
            >
              Apply via SII Portal
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
