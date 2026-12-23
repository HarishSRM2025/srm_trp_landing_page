import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  FlaskConical,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const highlights = [
  {
    title: 'State-of-the-Art Infrastructure',
    text: 'Modern multi-storey academic blocks, smart classrooms, and collaborative spaces designed for engineering education.',
    icon: Building2,
    tone: 'navy',
  },
  {
    title: 'HiTech Library',
    text: 'Extensive departmental collections, digital journals, and quiet study zones supporting focused academic research.',
    icon: BookOpen,
    tone: 'crimson',
  },
  {
    title: 'Fully Equipped Research Labs',
    text: 'Hands-on laboratory facilities spanning robotics, automation, computing, electronics, and core engineering.',
    icon: FlaskConical,
    tone: 'green',
  },
  {
    title: 'Vibrant Campus Life',
    text: 'Active student clubs, technical hackathons, cultural festivals, and international internship opportunities.',
    icon: Sparkles,
    tone: 'gold',
  },
  {
    title: 'Green & Eco Friendly Campus',
    text: 'Palm-lined avenues and lush open spaces on NH 45, fostering a calm and sustainable learning environment.',
    icon: Leaf,
    tone: 'green',
  },
  {
    title: 'Accredited Excellence',
    text: 'Autonomous institution approved by AICTE, NAAC A+ accredited, and affiliated to Anna University, Chennai.',
    icon: Award,
    tone: 'navy',
  },
];

export default function HomeBenefits() {
  const [ref, visible] = useReveal({ threshold: 0.08 });

  return (
    <section className="section home-benefits" id="benefits">
      <div className="container">
        <SectionTitle
          eyebrow="About TRP"
          title="Why Study in SRM TRP?"
          subtitle="Continuing the legacy of the SRM Group of Institutions with modern academics, innovation, and holistic student growth."
        />

        <div className="simple-why-grid" ref={ref}>
          {highlights.map(({ title, text, icon: Icon, tone }, i) => (
            <article
              key={title}
              className={`simple-why-card tone-${tone} reveal reveal-delay-${Math.min(i, 4)} ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="simple-why-icon" aria-hidden="true">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="section-bottom-link">
          <Link to="/courses" className="btn btn-outline-navy">
            Explore Courses
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
