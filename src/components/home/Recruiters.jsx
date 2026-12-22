import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useCountUp, useReveal } from '../../hooks/useReveal.js';

function PlacementStat({ icon: Icon, value, suffix, label, tone }) {
  const [ref, visible] = useReveal({ threshold: 0.2 });
  const count = useCountUp(value, 1100, visible);

  return (
    <div
      className={`recruiter-stat-card tone-${tone} reveal ${
        visible ? 'is-visible' : ''
      }`}
      ref={ref}
    >
      <div className="recruiter-stat-icon-box" aria-hidden="true">
        <Icon size={22} />
      </div>
      <div className="recruiter-stat-copy">
        <strong>
          {count}
          {suffix}
        </strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

const recruiters = [
  { name: 'Amazon', src: '/images/recruiters/amazon.jpg' },
  { name: 'Google', src: '/images/recruiters/google.jpg' },
  { name: 'Atlassian', src: '/images/recruiters/atlassian.jpg' },
  { name: 'Arista', src: '/images/recruiters/arista.jpg' },
  { name: 'IBM', src: '/images/recruiters/ibm.jpg' },
  { name: 'Zoho', src: '/images/recruiters/zoho.jpg' },
  { name: 'Infosys', src: '/images/recruiters/infosys.jpg' },
  { name: 'Tata Consultancy Services', src: '/images/recruiters/tcs.jpg' },
  { name: 'Wipro', src: '/images/recruiters/wipro.jpg' },
  { name: 'Cognizant', src: '/images/recruiters/cognizant.png' },
  { name: 'Tech Mahindra', src: '/images/recruiters/tech-mahindra.png' },
  { name: 'Wells Fargo', src: '/images/recruiters/wells-fargo.png' },
  { name: 'Honeywell', src: '/images/recruiters/honeywell.png' },
  { name: 'Autodesk', src: '/images/recruiters/autodesk.webp' },
  { name: 'Renault Nissan', src: '/images/recruiters/renault-nissan.jpg' },
];

const placementSpotlights = [
  {
    name: 'Jeyakartika G',
    department: 'B.Tech – AI & DS',
    ctc: '14 LPA',
    ctcLabel: 'CTC Package',
    company: 'Shnoor International LLC',
    photo: '/images/trp-placements/jeyakartika-g.webp',
    logo: '/images/trp-recruiters-2027/shnoor.webp',
  },
  {
    name: 'R. Arun Balaji',
    department: 'B.E – CSE',
    ctc: '14 LPA',
    ctcLabel: 'CTC Package',
    company: 'Shnoor International LLC',
    photo: '/images/trp-placements/r-arun-balaji.webp',
    logo: '/images/trp-recruiters-2027/shnoor.webp',
  },
  {
    name: 'Mounika M',
    department: 'B.E – EEE',
    ctc: '14 LPA',
    ctcLabel: 'CTC Package',
    company: 'Shnoor International LLC',
    photo: '/images/trp-placements/mounika-m.webp',
    logo: '/images/trp-recruiters-2027/shnoor.webp',
  },
  {
    name: 'Priyaa Ravi',
    department: 'B.Tech – AI & DS',
    ctc: '10.75 LPA',
    ctcLabel: 'CTC Package',
    company: 'IBM',
    photo: '/images/trp-placements/priyaa-ravi.webp',
    logo: '/images/trp-recruiters-2027/ibm.webp',
  },
  {
    name: 'R. Rajadurai',
    department: 'B.E – CSE',
    ctc: '10 LPA',
    ctcLabel: 'CTC Package',
    company: 'Rocket',
    photo: '/images/trp-placements/r-rajadurai.webp',
    logo: '/images/trp-recruiters-2027/rocket.webp',
  },
  {
    name: 'Mohamed Faisal S',
    department: 'B.E – CSE',
    ctc: '7 LPA',
    ctcLabel: 'CTC Package',
    company: 'TCS Digital',
    photo: '/images/trp-placements/mohamed-faisal-s.webp',
    logo: '/images/trp-recruiters-2027/tcs.webp',
  },
  {
    name: 'Aarthi S',
    department: 'B.E – CSE',
    ctc: '₹50,000 / mo',
    ctcLabel: 'Internship Stipend',
    company: 'IBM',
    photo: '/images/trp-placements/aarthi-s.webp',
    logo: '/images/trp-recruiters-2027/ibm.webp',
  },
];

function getVisibleCount() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 980) return 2;
  if (window.innerWidth <= 1180) return 3;
  return 4;
}

export default function Recruiters() {
  const [logoRef, logoVisible] = useReveal({ threshold: 0.08 });
  const [swiperWrapRef, swiperWrapVisible] = useReveal({ threshold: 0.08 });

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const maxIndex = Math.max(0, placementSpotlights.length - visibleCount);

  useEffect(() => {
    const onResize = () => {
      const count = getVisibleCount();
      setVisibleCount(count);
      setIndex((prev) => Math.min(prev, Math.max(0, placementSpotlights.length - count)));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const handlePrev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const handleNext = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const onTouchEnd = (e) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (delta > 45) handleNext();
    else if (delta < -45) handlePrev();
    setPaused(false);
  };

  return (
    <section
      className="section recruiters-section"
      id="recruiters"
      aria-label="Our Major Recruiters and Placement Records"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Placements & Careers"
          title="Our Major Recruiters"
          subtitle="99% placements. Real offers. Strong placement support connecting SRM TRP Engineering College graduates with leading global employers."
        />

        {/* Compact Placement KPI Row */}
        <div className="recruiters-stats-row">
          <PlacementStat icon={TrendingUp} value={99} suffix="%" label="Placements" tone="navy" />
          <PlacementStat icon={Briefcase} value={90} suffix="+" label="Interview Avenues" tone="crimson" />
          <PlacementStat icon={Award} value={580} suffix="+" label="Placement Offers" tone="green" />
          <PlacementStat icon={Sparkles} value={35} suffix=" LPA" label="Maximum Package" tone="gold" />
        </div>

        {/* Clean Symmetrical 5x3 Company Logo Wall */}
        <div
          className={`recruiter-wall reveal ${logoVisible ? 'is-visible' : ''}`}
          ref={logoRef}
        >
          <div className="recruiter-wall-head">
            <h3>Trusted by Leading Global Recruiters</h3>
            <span>150+ recruiting partners across technology, automotive, consulting &amp; core engineering</span>
          </div>

          <div className="recruiter-wall-grid">
            {recruiters.map((company) => (
              <div className="recruiter-tile" key={company.name} title={company.name}>
                <img src={company.src} alt={company.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Placed Student Profiles Swiper */}
        <div
          className={`placement-swiper-box reveal ${swiperWrapVisible ? 'is-visible' : ''}`}
          ref={swiperWrapRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="swiper-box-head">
            <div>
              <span className="spotlight-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                Placement Records · 2027
              </span>
              <h3>Student Placement Spotlights</h3>
            </div>

            <div className="swiper-nav-group" aria-label="Student profile slider controls">
              <button
                type="button"
                className="swiper-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous placed student"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                className="swiper-arrow-btn"
                onClick={handleNext}
                aria-label="Next placed student"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div
            className="swiper-viewport"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="swiper-track"
              style={{
                '--visible': visibleCount,
                transform: `translateX(calc(-${index} * (100% / ${visibleCount})))`,
              }}
            >
              {placementSpotlights.map((student) => (
                <div className="swiper-slide" key={student.name}>
                  <article className="spotlight-profile-card">
                    <div className="spotlight-profile-media">
                      <img src={student.photo} alt={student.name} loading="lazy" />
                      <div className="spotlight-package-badge">
                        <small>{student.ctcLabel}</small>
                        <strong>{student.ctc}</strong>
                      </div>
                    </div>
                    <div className="spotlight-profile-body">
                      <h4>{student.name}</h4>
                      <span className="spotlight-dept">{student.department}</span>
                      <div className="spotlight-company-box">
                        <img src={student.logo} alt={student.company} loading="lazy" />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="swiper-dots" role="tablist" aria-label="Placement slides">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={index === idx}
                aria-label={`Go to slide ${idx + 1}`}
                className={`swiper-dot ${index === idx ? 'is-active' : ''}`}
                onClick={() => setIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
