import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const testimonials = [
  {
    name: 'Karen Rajathi',
    role: 'Software Engineer, TD Bank, Canada',
    batch: 'CSE · Batch 2011-2015',
    package: '$90,000 / annum',
    photo: '/images/alumni/karen-rajathi.webp',
    program: 'B.E. CSE',
    courseSlug: 'computer-science-and-engineering',
    tone: 'navy',
    quote:
      'My journey from SRM TRP Engineering College to the international banking and technology sector has been rewarding, and the strong academic foundation I gained here continues to inspire my professional growth.',
  },
  {
    name: 'Hariharan Thirugnanasambandam',
    role: 'Senior Software Engineer, TikTok, USA',
    batch: 'Mechanical · Batch 2013-2017',
    package: '₹1 Cr / annum',
    photo: '/images/alumni/hariharan-thirugnanasambandam.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'crimson',
    quote:
      'My journey from SRM TRP Engineering College to the global technology industry has been an incredible experience, and the strong foundation I received continues to motivate me to achieve greater professional milestones.',
  },
  {
    name: 'Ravivarma Ramadas',
    role: 'Lead Data Engineer, Relevantz Technologies',
    batch: 'ECE · Batch 2013-2017',
    package: '₹35 LPA',
    photo: '/images/alumni/ravivarma-ramadas.webp',
    program: 'B.E. ECE',
    courseSlug: 'electronics-and-communication-engineering',
    tone: 'green',
    quote:
      'My academic journey at SRM TRP Engineering College provided the foundation and problem-solving skills that helped me transition into the technology industry and grow into a Lead Data Engineer.',
  },
  {
    name: 'Gokul Gandhi',
    role: 'Assistant Consultant, TCS, Chennai',
    batch: 'ECE · Batch 2011-2015',
    package: '₹25 LPA',
    photo: '/images/alumni/gokul-gandhi.webp',
    program: 'B.E. ECE',
    courseSlug: 'electronics-and-communication-engineering',
    tone: 'gold',
    quote:
      'SRM TRP Engineering College laid the foundation for my professional journey, and the knowledge and guidance I gained continue to inspire my growth as an Assistant Consultant at TCS.',
  },
  {
    name: 'Parmesh Raja Udayar',
    role: 'Technical Sales Manager, CorrosionRADAR Ltd., UAE',
    batch: 'Mechanical · Batch 2011-2015',
    package: '$80,000 / annum',
    photo: '/images/alumni/parmesh-raja-udayar.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'navy',
    quote:
      'SRM TRP Engineering College laid a strong foundation for my professional journey, helping me combine my engineering knowledge with business skills to build an international career in technical sales and management.',
  },
  {
    name: 'Haripriya Gunasekar',
    role: 'Senior Associate, Cognizant, Chennai',
    batch: 'EEE · Batch 2012-2016',
    package: '₹20 LPA',
    photo: '/images/alumni/haripriya-gunasekar.webp',
    program: 'B.E. EEE',
    courseSlug: 'electrical-and-electronics-engineering',
    tone: 'crimson',
    quote:
      'The knowledge, skills, and confidence I gained at SRM TRP Engineering College have been instrumental in my professional journey and continue to motivate me to achieve new milestones in my career.',
  },
  {
    name: 'Mohamed Hanief Tajudeen',
    role: 'Lead Project Engineer, Saudi Arabia',
    batch: 'EEE · Batch 2015-2019',
    package: '₹20 LPA',
    photo: '/images/alumni/mohamed-hanief-tajudeen.webp',
    program: 'B.E. EEE',
    courseSlug: 'electrical-and-electronics-engineering',
    tone: 'green',
    quote:
      'The technical knowledge and practical learning experience at SRM TRP Engineering College played a significant role in shaping my engineering career and helping me take on leadership responsibilities in international projects.',
  },
  {
    name: 'Hemanth Kumar',
    role: 'Senior Costing Engineer, Caterpillar',
    batch: 'Mechanical · Batch 2013-2017',
    package: '₹18 LPA',
    photo: '/images/alumni/hemanth-kumar.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'gold',
    quote:
      'The strong engineering foundation and learning experience at SRM TRP played an important role in shaping my career and helping me grow as a Senior Costing Engineer at Caterpillar.',
  },
  {
    name: 'Ajith',
    role: 'QA/QC Inspector, Interface Technical Inspection, Dubai',
    batch: 'Mechanical · Batch 2018-2022',
    package: '₹18 LPA',
    photo: '/images/alumni/ajith.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'navy',
    quote:
      'SRM TRP Engineering College provided the strong technical foundation that shaped my career in welding inspection and quality assurance, motivating me to pursue international certifications and professional excellence.',
  },
  {
    name: 'Rizwanul Hassan J',
    role: 'Project Lead, SRM Technologies, Chennai',
    batch: 'ECE · Batch 2011-2015',
    package: '₹17 LPA',
    photo: '/images/alumni/rizwanul-hassan-j.webp',
    program: 'B.E. ECE',
    courseSlug: 'electronics-and-communication-engineering',
    tone: 'crimson',
    quote:
      'SRM TRP Engineering College provided me with the technical knowledge and confidence to grow professionally and take on leadership responsibilities as a Project Lead.',
  },
  {
    name: 'Karthikeyan K',
    role: 'Senior Welding Engineer, ESAB, Chennai',
    batch: 'Mechanical · Batch 2014-2018',
    package: '₹15 LPA',
    photo: '/images/alumni/karthikeyan-k.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'green',
    quote:
      'My journey at SRM TRP Engineering College gave me the technical foundation and confidence to pursue my passion for welding engineering and establish myself as a Senior Welding Engineer at ESAB.',
  },
  {
    name: 'Mohamed Ibrahim',
    role: 'Project Engineer, Exact Technical Solutions, Saudi Arabia',
    batch: 'Mechanical · Batch 2018-2022',
    package: '₹10 LPA',
    photo: '/images/alumni/mohamed-ibrahim.webp',
    program: 'B.E. Mechanical',
    courseSlug: 'mechanical-engineering',
    tone: 'gold',
    quote:
      'My education at SRM TRP Engineering College equipped me with the technical knowledge and practical foundation that helped me build my career as a Project Engineer in the international engineering industry.',
  },
];

const PAGE_SIZE = 3;

export default function StudentFeedback() {
  const [page, setPage] = useState(0);
  const [ref, visible] = useReveal({ threshold: 0.08 });

  const totalPages = Math.ceil(testimonials.length / PAGE_SIZE);
  const currentItems = testimonials.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  const handlePrev = () =>
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  const handleNext = () =>
    setPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));

  return (
    <section
      className="section feedback-section"
      id="feedback"
      aria-label="Alumni Testimonials and Student Feedback"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Alumni Testimonials"
          title="Student Feedback & Stories"
          subtitle="Real stories from SRM TRP Engineering College graduates thriving at leading global organizations across India, Canada, USA, UAE, and Saudi Arabia."
        />

        <div className="feedback-grid" ref={ref}>
          {currentItems.map((item, i) => (
            <article
              key={item.name}
              className={`feedback-card feedback-tone-${item.tone} reveal reveal-delay-${i} ${
                visible ? 'is-visible' : ''
              }`}
            >
              <span className="feedback-quote-mark" aria-hidden="true">
                <Quote size={44} />
              </span>

              <div className="feedback-profile-top">
                <span className="feedback-photo-wrap">
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="feedback-photo"
                    loading="lazy"
                  />
                </span>
                <div className="feedback-profile-meta">
                  <strong>{item.name}</strong>
                  <span className="feedback-role">{item.role}</span>
                  <span className="feedback-package">{item.package}</span>
                </div>
              </div>

              <blockquote className="feedback-quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="feedback-author">
                <span className="feedback-batch">{item.batch}</span>
                <Link
                  to={`/courses/${item.courseSlug}`}
                  className="feedback-program-link"
                >
                  {item.program}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="feedback-controls">
          <button
            type="button"
            className="feedback-nav-btn"
            onClick={handlePrev}
            aria-label="Previous alumni testimonials"
          >
            <ChevronLeft size={18} />
          </button>

          <div
            className="feedback-dots"
            role="tablist"
            aria-label="Alumni testimonial pages"
          >
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={page === idx}
                aria-label={`Show testimonial page ${idx + 1} of ${totalPages}`}
                className={`feedback-dot ${page === idx ? 'is-active' : ''}`}
                onClick={() => setPage(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="feedback-nav-btn"
            onClick={handleNext}
            aria-label="Next alumni testimonials"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <p className="feedback-counter" aria-live="polite">
          Showing {page * PAGE_SIZE + 1}&ndash;
          {Math.min((page + 1) * PAGE_SIZE, testimonials.length)} of{' '}
          {testimonials.length} alumni testimonials
        </p>
      </div>
    </section>
  );
}
