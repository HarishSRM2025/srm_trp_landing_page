import { ArrowRight, ArrowUpRight, BookOpen, FlaskConical, GraduationCap, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const campusHighlights = [
  {
    tag: 'Infrastructure',
    title: 'State-of-the-Art Infrastructure',
    text: 'Multi-storey academic blocks set around open lawns on the Irungalur campus, designed for modern engineering learning.',
    image: '/images/trp-campus/srm-trp-main-block.webp',
    alt: 'SRM TRP Engineering College main block entrance',
  },
  {
    tag: 'Learning',
    title: 'HiTech Library',
    text: 'Quiet, resource-rich study spaces equipped with extensive departmental collections and digital access for students.',
    image: '/images/trp-campus/library-students-laptop.webp',
    alt: 'Students studying together in the SRM TRP HiTech Library',
  },
  {
    tag: 'Innovation',
    title: 'Fully Equipped Research Labs',
    text: 'Hands-on laboratory environments spanning robotics, automation, computing, electronics, and core engineering disciplines.',
    image: '/images/trp-campus/research-lab-robotics-hd.webp',
    alt: 'Students working with robotics equipment in the research lab',
  },
  {
    tag: 'Student Life',
    title: 'Vibrant Campus Life',
    text: 'Dynamic cultural nights, student clubs, technical hackathons, and international internship opportunities.',
    image: '/images/trp-campus/campus-concert-night-hd.webp',
    alt: 'Live concert night at SRM TRP Engineering College',
  },
  {
    tag: 'Sustainability',
    title: 'Green & Eco Friendly Campus',
    text: 'Palm-lined avenues and lush open spaces fostering a calm, eco-conscious academic environment on NH 45.',
    image: '/images/trp-campus/srm-trp-campus-aerial.webp',
    alt: 'Aerial view of the green SRM TRP Engineering College campus',
  },
];

const researchMetrics = [
  { icon: BookOpen, value: '354+', label: 'Research Publications' },
  { icon: GraduationCap, value: '265+', label: 'Q1 & Q2 Publications' },
  { icon: FlaskConical, value: '2,595+', label: 'Citations' },
  { icon: Trophy, value: '43+', label: 'Institutional h-index' },
];

export default function HomeBenefits() {
  const [gridRef, gridVisible] = useReveal({ threshold: 0.08 });
  const [metricsRef, metricsVisible] = useReveal({ threshold: 0.15 });

  return (
    <section className="section home-benefits" id="benefits">
      <div className="container">
        <SectionTitle
          eyebrow="About TRP"
          title="Why Study in SRM TRP?"
          subtitle="An autonomous engineering college continuing the legacy of the SRM Group of Institutions — approved by AICTE and affiliated to Anna University, Chennai."
        />

        <div className="trp-why-grid" ref={gridRef}>
          {campusHighlights.map((item, i) => (
            <article
              key={item.title}
              className={`trp-why-card ${i === 0 ? 'is-featured' : ''} reveal reveal-delay-${Math.min(i, 4)} ${
                gridVisible ? 'is-visible' : ''
              }`}
            >
              <div className="trp-why-media">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="trp-why-tag">{item.tag}</span>
              </div>
              <div className="trp-why-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className={`trp-research-strip reveal ${metricsVisible ? 'is-visible' : ''}`}
          ref={metricsRef}
          aria-label="Research and innovation metrics"
        >
          <div className="trp-research-head">
            <span className="trp-research-eyebrow">Research &amp; Innovation</span>
            <h3>Built for Discovery &amp; Impact</h3>
            <p>
              2 faculty members recognized among the World&apos;s Top 2%
              Scientists (Stanford&ndash;Elsevier), alongside Green Gown 2025
              sustainability recognition.
            </p>
          </div>

          <div className="trp-research-metrics">
            {researchMetrics.map(({ icon: Icon, value, label }) => (
              <div className="trp-research-stat" key={label}>
                <Icon size={20} aria-hidden="true" />
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section-bottom-link trp-why-actions">
          <Link to="/courses" className="btn btn-primary">
            Explore Courses
            <ArrowRight size={15} />
          </Link>
          <a
            href="https://apply.trp.srmtrichy.edu.in/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-navy"
          >
            Official Admissions Portal
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
