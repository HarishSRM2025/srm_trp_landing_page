import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  FileText,
  Globe2,
  GraduationCap,
  Layers3,
  MapPin,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getCourseBySlug, getRelatedCourses } from '../data/courses.js';
import { getCurriculumBySlug } from '../data/curriculum.js';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);
  const [openSemester, setOpenSemester] = useState(0);

  if (!course) {
    return (
      <section className="section course-not-found">
        <div className="container">
          <div className="course-not-found-card">
            <GraduationCap size={42} />
            <h1>Course Not Found</h1>
            <p>
              We couldn&apos;t locate the course you requested. Browse all
              available undergraduate and postgraduate programs below.
            </p>
            <Link to="/courses" className="btn btn-primary">
              <ArrowLeft size={16} />
              Back to All Courses
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const Icon = course.icon;
  const relatedCourses = getRelatedCourses(course, 3);
  const curriculum = getCurriculumBySlug(course.slug);
  const heroBg = curriculum?.heroImage || '/images/trp-campus/srm-trp-main-block.webp';

  return (
    <>
      <section className={`course-detail-hero course-hero-has-image course-tone-${course.tone}`}>
        <div
          className="courses-hero-bg"
          style={{ backgroundImage: `url('${heroBg}')` }}
          aria-hidden="true"
        />
        <div className="courses-hero-scrim" aria-hidden="true" />
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container">
          <nav className="course-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/courses">Courses</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{course.shortTitle}</span>
          </nav>

          <div className="course-detail-hero-grid">
            <div className="course-detail-hero-copy">
              <div className="course-detail-badges">
                <span className="course-hero-pill is-gold">
                  {course.degree} Program
                </span>
                <span className="course-hero-pill">{course.levelLabel}</span>
                <span className="course-hero-pill">{course.code}</span>
              </div>

              <h1>
                {course.degree} {course.title}
              </h1>
              <p className="course-hero-dept">{course.department}</p>
              <p className="course-hero-summary">{course.summary}</p>

              <div className="hero-cta-row">
                <a
                  href="https://studyinindia.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Apply Now via SII
                  <ArrowUpRight size={16} />
                </a>
                <Link to="/courses" className="btn btn-glass">
                  <ArrowLeft size={15} />
                  All Courses
                </Link>
              </div>
            </div>

            <div className="course-hero-icon-panel" aria-hidden="true">
              <span className="course-hero-icon-ring">
                <Icon size={58} />
              </span>
              <strong>{course.code}</strong>
              <small>{course.duration}</small>
            </div>
          </div>

          <div className="course-quick-nav" aria-label="Jump to section">
            <a href="#description">Description</a>
            {curriculum && <a href="#curriculum">Curriculum</a>}
            <a href="#eligibility">Eligibility</a>
            <a href="#scope">Scope of the Course</a>
            <a href="#related">Related Programs</a>
          </div>
        </div>
      </section>

      <section className="section course-detail-body">
        <div className="container">
          <div className="course-detail-layout">
            <div className="course-detail-main">
              {/* 1. Description */}
              <article
                id="description"
                className="course-section-card"
                aria-labelledby="description-heading"
              >
                <div className="course-section-head">
                  <span className="course-section-icon tone-navy" aria-hidden="true">
                    <BookOpen size={22} />
                  </span>
                  <div>
                    <span className="course-section-eyebrow">Overview</span>
                    <h2 id="description-heading">Course Description</h2>
                  </div>
                </div>

                <p className="course-description-text">{course.description}</p>

                <h3 className="course-subheading">
                  <Layers3 size={18} />
                  Core Focus Areas &amp; Key Subjects
                </h3>
                <ul className="course-highlights-grid">
                  {course.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 1b. Curriculum */}
              {curriculum && (
                <article
                  id="curriculum"
                  className="course-section-card"
                  aria-labelledby="curriculum-heading"
                >
                  <div className="course-section-head">
                    <span className="course-section-icon tone-navy" aria-hidden="true">
                      <FileText size={22} />
                    </span>
                    <div className="curriculum-head-copy">
                      <span className="course-section-eyebrow">
                        {curriculum.regulation}
                      </span>
                      <h2 id="curriculum-heading">Curriculum &amp; Syllabus</h2>
                    </div>
                  </div>

                  <p className="course-description-text">
                    {curriculum.overview}
                  </p>

                  <div className="curriculum-accordion">
                    {curriculum.semesters.map((sem, idx) => {
                      const isOpen = openSemester === idx;
                      return (
                        <div
                          key={sem.term}
                          className={`curriculum-sem-item ${isOpen ? 'is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="curriculum-sem-trigger"
                            aria-expanded={isOpen}
                            onClick={() => setOpenSemester(isOpen ? -1 : idx)}
                          >
                            <span className="curriculum-sem-badge">{sem.term}</span>
                            <span className="curriculum-sem-title">{sem.title}</span>
                            <span className="curriculum-sem-count">
                              {sem.subjects.length} subjects
                            </span>
                            <ChevronDown
                              size={18}
                              className="curriculum-sem-chevron"
                              aria-hidden="true"
                            />
                          </button>

                          {isOpen && (
                            <div className="curriculum-sem-panel">
                              <ul className="curriculum-subject-list">
                                {sem.subjects.map((subject) => (
                                  <li key={subject}>
                                    <CheckCircle2 size={15} aria-hidden="true" />
                                    <span>{subject}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="curriculum-official-row">
                    <span>
                      Indicative curriculum structure aligned with Anna University
                      &amp; SRM TRP Engineering College norms.
                    </span>
                    <a
                      href={curriculum.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-navy btn-sm"
                    >
                      Official Syllabus Page
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              )}

              {/* 2. Eligibility */}
              <article
                id="eligibility"
                className="course-section-card"
                aria-labelledby="eligibility-heading"
              >
                <div className="course-section-head">
                  <span
                    className="course-section-icon tone-crimson"
                    aria-hidden="true"
                  >
                    <ShieldCheck size={22} />
                  </span>
                  <div>
                    <span className="course-section-eyebrow">
                      Admission Criteria
                    </span>
                    <h2 id="eligibility-heading">Eligibility Criteria</h2>
                  </div>
                </div>

                <div className="eligibility-block">
                  <h3>Regular Entry</h3>
                  <ul className="eligibility-list">
                    {course.eligibility.regular.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {course.eligibility.lateral && (
                  <div className="eligibility-block">
                    <h3>Lateral Entry (Direct 2nd Year / 3rd Semester)</h3>
                    <ul className="eligibility-list">
                      {course.eligibility.lateral.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={17} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="eligibility-intl-note">
                  <Globe2 size={20} aria-hidden="true" />
                  <div>
                    <strong>For International Students</strong>
                    <p>{course.eligibility.international}</p>
                  </div>
                </div>
              </article>

              {/* 3. Scope of the Course */}
              <article
                id="scope"
                className="course-section-card"
                aria-labelledby="scope-heading"
              >
                <div className="course-section-head">
                  <span className="course-section-icon tone-green" aria-hidden="true">
                    <TrendingUp size={22} />
                  </span>
                  <div>
                    <span className="course-section-eyebrow">
                      Future Outlook
                    </span>
                    <h2 id="scope-heading">Scope of the Course</h2>
                  </div>
                </div>

                <p className="course-description-text">
                  {course.scope.overview}
                </p>

                <div className="scope-columns">
                  <div className="scope-box">
                    <h3>
                      <Briefcase size={17} />
                      Career Opportunities
                    </h3>
                    <ul className="scope-role-list">
                      {course.scope.roles.map((role) => (
                        <li key={role}>
                          <ArrowRight size={14} aria-hidden="true" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="scope-box">
                    <h3>
                      <Building2 size={17} />
                      Key Hiring Sectors
                    </h3>
                    <div className="scope-sector-tags">
                      {course.scope.sectors.map((sector) => (
                        <span key={sector}>{sector}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="scope-higher-studies">
                  <Compass size={20} aria-hidden="true" />
                  <div>
                    <strong>Higher Studies &amp; Research Pathways</strong>
                    <p>{course.scope.higherStudies}</p>
                  </div>
                </div>
              </article>
            </div>

            <aside className="course-detail-sidebar" aria-label="Course quick facts">
              <div className="course-facts-card">
                <h3>Program Snapshot</h3>
                <dl className="course-facts-list">
                  <div>
                    <dt>
                      <GraduationCap size={15} /> Degree
                    </dt>
                    <dd>{course.degree}</dd>
                  </div>
                  <div>
                    <dt>
                      <Layers3 size={15} /> Level
                    </dt>
                    <dd>{course.levelLabel}</dd>
                  </div>
                  <div>
                    <dt>
                      <Clock size={15} /> Duration
                    </dt>
                    <dd>{course.duration}</dd>
                  </div>
                  <div>
                    <dt>
                      <Globe2 size={15} /> Medium
                    </dt>
                    <dd>English</dd>
                  </div>
                  <div>
                    <dt>
                      <MapPin size={15} /> Campus
                    </dt>
                    <dd>Tiruchirappalli, TN</dd>
                  </div>
                </dl>

                <div className="course-facts-actions">
                  <a
                    href="https://studyinindia.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Apply on SII Portal
                    <ArrowUpRight size={16} />
                  </a>
                  <Link to="/#steps" className="btn btn-outline-navy btn-sm">
                    View 6-Step Admission Guide
                  </Link>
                </div>

                <p className="course-facts-note">
                  Eligibility and seat intake follow Anna University and Study
                  in India admission guidelines.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section related-courses-section" id="related">
        <div className="container">
          <div className="related-courses-head">
            <div>
              <span className="section-eyebrow">Keep Exploring</span>
              <h2>Related Programs</h2>
            </div>
            <Link to="/courses" className="btn btn-outline-navy btn-sm">
              View All Programs
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="courses-grid">
            {relatedCourses.map((item) => {
              const ItemIcon = item.icon;
              return (
                <article
                  key={item.slug}
                  className={`course-card course-tone-${item.tone}`}
                >
                  <div className="course-card-top">
                    <span className="course-card-icon" aria-hidden="true">
                      <ItemIcon size={22} />
                    </span>
                    <div className="course-card-badges">
                      <span className="course-degree-badge">{item.degree}</span>
                      <span className="course-level-badge">
                        {item.levelLabel}
                      </span>
                    </div>
                  </div>
                  <h3>
                    <Link to={`/courses/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="course-card-summary">{item.summary}</p>
                  <Link
                    to={`/courses/${item.slug}`}
                    className="course-card-link"
                  >
                    View Course Details
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
