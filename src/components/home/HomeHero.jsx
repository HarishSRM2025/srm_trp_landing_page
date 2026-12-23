import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomeHero() {
  return (
    <section className="home-hero home-hero-trp home-hero-simple home-hero-editorial" id="hero">
      <div className="hero-backdrop hero-backdrop-trp" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container">
        <div className="home-hero-centered">
          <div className="hero-pill-row">
            <span className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              Admissions Open 2027
            </span>
            <span className="hero-code-pill">Counselling Code: 3795</span>
          </div>

          <h1>
            Start Your Journey
            <br />
            to <em>Success</em>
          </h1>

          <p className="hero-lead">
            SRM TRP Engineering College — an autonomous institution affiliated
            to Anna University, built for learning, discovery, and innovation.
          </p>

          <div className="hero-cta-row">
            <Link to="/courses" className="btn btn-primary">
              Explore Programmes
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://apply.trp.srmtrichy.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-glass"
            >
              Apply Now
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-location-caption">
            <MapPin size={14} aria-hidden="true" />
            <span>NH 45, Irungalur, Tiruchirappalli · NAAC &lsquo;A+&rsquo; Grade</span>
          </div>
        </div>
      </div>
    </section>
  );
}
