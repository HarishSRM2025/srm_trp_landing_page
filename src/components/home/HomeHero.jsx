import { ArrowRight, ArrowUpRight, Award, Globe2, GraduationCap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const scholarships = [
  {
    value: '40%',
    title: 'Chairman – Merit Scholarship',
    text: 'For NRI/OCI/PIO students with 70%+ in PCM (Grade 12).',
  },
  {
    value: '75%',
    title: 'Economic Scholarship',
    text: 'For international students (SAARC / Africa) based on Grade 12 / A Level.',
  },
  {
    value: 'Special',
    title: 'GCC Region Scholarship',
    text: 'For students from Bahrain, Kuwait, Oman, Qatar, Saudi Arabia & UAE.',
  },
];

const accreditations = [
  { src: '/images/trp-accreditation/naac-a-plus.png', alt: 'NAAC A+ Grade' },
  { src: '/images/trp-accreditation/nba.png', alt: 'NBA Accredited' },
  { src: '/images/trp-accreditation/aicte.png', alt: 'AICTE Approved' },
  { src: '/images/trp-accreditation/anna-university.png', alt: 'Anna University Affiliated' },
];

export default function HomeHero() {
  return (
    <section className="home-hero home-hero-trp" id="hero">
      <div
        className="hero-backdrop hero-backdrop-trp"
        aria-hidden="true"
      />
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container">
        <div className="home-hero-grid">
          <div className="home-hero-inner">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              Admissions Open 2027 · Counselling Code: 3795
            </div>

            <h1>
              Start Your Journey
              <br />
              to <em>Success</em>
            </h1>

            <p className="hero-lead">
              SRM TRP is a place for learning, discovery, innovation and
              expression. Join the premier autonomous institution affiliated to
              Anna University that will upskill your talent.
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

            <div className="hero-trust-strip" aria-label="Institution highlights">
              <span className="hero-trust-item">
                <ShieldCheck size={17} />
                Autonomous Institution
              </span>
              <span className="hero-trust-item">
                <Award size={17} />
                NAAC &lsquo;A+&rsquo; Grade
              </span>
              <span className="hero-trust-item">
                <GraduationCap size={17} />
                8 UG &amp; 6 PG Programmes
              </span>
              <span className="hero-trust-item">
                <Globe2 size={17} />
                1,500+ Scholarships / Year
              </span>
            </div>

            <div className="hero-accreditation-strip" aria-label="Accreditations and approvals">
              {accreditations.map((item) => (
                <div className="hero-accred-pill" key={item.alt}>
                  <img src={item.src} alt={item.alt} />
                </div>
              ))}
            </div>
          </div>

          <aside className="hero-scholarship-widget" aria-label="International Scholarships">
            <div className="hero-widget-head">
              <span className="hero-widget-eyebrow">International Scholarships</span>
              <h2>Scholarships for Deserving Students</h2>
              <p>1,500+ students avail scholarships every year at SRM TRP.</p>
            </div>
            <div className="hero-widget-list">
              {scholarships.map((item) => (
                <div className="hero-widget-item" key={item.title}>
                  <span className="hero-widget-value">{item.value}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.text}</small>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://apply.trp.srmtrichy.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-white hero-widget-cta"
            >
              Register for 2027 Intake
              <ArrowUpRight size={15} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
