import SectionTitle from '../home/SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const cards = [
  {
    tag: 'Academics',
    title: 'Education Quality',
    text: 'Explore India’s leading universities offering a wide spectrum of undergraduate, postgraduate, and research programs.',
    photo: 'photo-quality',
  },
  {
    tag: 'Campus Life',
    title: 'Cultural Experience',
    text: 'Immerse yourself in India’s vibrant tapestry of culture — festivals, languages, cuisine, and inclusive student communities.',
    photo: 'photo-culture',
  },
  {
    tag: 'Value',
    title: 'Cost-effective',
    text: 'Competitive tuition fees and accessible living expenses make India an attractive, high-value destination for students.',
    photo: 'photo-cost',
  },
];

const reasons = [
  ['Globally Recognized Degrees', 'Qualifications widely respected across academic and professional pathways worldwide.'],
  ['Vast Program Selection', 'Explore 25,290+ courses across engineering, management, sciences, arts, and emerging fields.'],
  ['English-Medium Instruction', 'Learn smoothly in classrooms where English is the primary language of instruction.'],
  ['Strong Research Ecosystem', 'Engage with innovation hubs, laboratories, and interdisciplinary academic projects.'],
  ['Affordable Living & Tuition', 'Quality higher education without overwhelming financial burden compared to many global hubs.'],
  ['Single-Window Admissions', 'Track registration, multi-institute applications, and offers using one SII Student ID.'],
  ['Rich Heritage & Diversity', 'Experience timeless traditions alongside modern metropolitan cities and student life.'],
  ['Welcoming International Desks', 'Dedicated campus support teams help students adapt comfortably to life in India.'],
  ['Student e-Visa Pathway', 'Structured documentation and clear post-arrival E-FRRO registration guidance.'],
  ['Strategic Global Hub', 'Connect with thriving industries, startups, and international peer networks in South Asia.'],
];

export default function WhyBenefits() {
  const [cardsRef, cardsVisible] = useReveal({ threshold: 0.1 });
  const [reasonsRef, reasonsVisible] = useReveal({ threshold: 0.1 });

  return (
    <section className="section why-benefits" id="benefits-overview">
      <div className="container">
        <SectionTitle
          eyebrow="Core Advantages"
          title="Benefits of Studying in India"
          subtitle="Three pillars that shape an unforgettable academic and personal journey for international learners."
        />

        <div className="why-card-grid" ref={cardsRef}>
          {cards.map(({ tag, title, text, photo }, i) => (
            <article
              className={`why-card why-tone-${i} reveal reveal-delay-${i} ${
                cardsVisible ? 'is-visible' : ''
              }`}
              key={title}
            >
              <div className="why-card-media">
                <div className={`why-card-photo ${photo}`} aria-hidden="true" />
                <span className="why-card-tag">{tag}</span>
              </div>
              <div className="why-card-copy">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div id="reasons" style={{ scrollMarginTop: '96px', paddingTop: '72px' }}>
          <SectionTitle
            eyebrow="Highlights"
            title="10 Reasons to Study in India"
            subtitle="Everything that makes India a standout destination for your higher education."
          />

          <div className="reasons-grid" ref={reasonsRef}>
            {reasons.map(([title, desc], i) => (
              <div
                key={title}
                className={`reason-row reveal ${reasonsVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${Math.min(i * 45, 360)}ms` }}
              >
                <span className="reason-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
