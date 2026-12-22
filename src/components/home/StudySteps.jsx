import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Search,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const steps = [
  {
    title: 'Explore programmes',
    text: 'Choose from 8 undergraduate and 6 postgraduate programmes across engineering, management, and research.',
    hint: 'Browse all courses',
    icon: BookOpen,
    to: '/courses',
  },
  {
    title: 'Check eligibility',
    text: 'UG: 10+2 with Mathematics, Physics and Chemistry. Lateral entry is available for UG programmes.',
    hint: 'AICTE & Anna University',
    icon: Search,
  },
  {
    title: 'Register online',
    text: 'Register on the official SRM TRP admissions portal with your mobile number (OTP) and email address.',
    hint: 'apply.trp.srmtrichy.edu.in',
    icon: UserPlus,
  },
  {
    title: 'Complete documentation',
    text: 'Submit your academic transcripts and required documents requested by the admissions office.',
    hint: 'Guided document upload',
    icon: Upload,
  },
  {
    title: 'Review / counselling',
    text: 'Your application proceeds through official admission review and personalised counselling.',
    hint: 'Counselling support',
    icon: Users,
  },
  {
    title: 'Confirm admission',
    text: 'Complete your seat confirmation as instructed and get ready to join the Tiruchirappalli campus.',
    hint: 'Welcome to SRM TRP',
    icon: BadgeCheck,
  },
];

export default function StudySteps() {
  const [flowRef, flowVisible] = useReveal({ threshold: 0.1 });
  const [ref, visible] = useReveal({ threshold: 0.08 });

  return (
    <section className="section steps-section" id="steps">
      <div className="container">
        <SectionTitle
          eyebrow="Application Flow"
          title="Steps to Study in SRM TRP"
          subtitle="Your admission, step by step. Indicative steps following Anna University / TNEA and SRM TRP Engineering College policy."
        />

        {/* Animated horizontal application progress flow */}
        <div
          className={`steps-flow-track reveal ${flowVisible ? 'is-visible' : ''}`}
          ref={flowRef}
          aria-hidden="true"
        >
          <div className="steps-flow-line">
            <span className="steps-flow-line-fill" />
          </div>
          {steps.map(({ title }, i) => (
            <div className="steps-flow-node" key={title} style={{ transitionDelay: `${i * 110}ms` }}>
              <span className="steps-flow-circle">{i + 1}</span>
              <span className="steps-flow-label">{title}</span>
            </div>
          ))}
        </div>

        <div className="steps-grid" ref={ref}>
          {steps.map(({ title, text, hint, icon: Icon, to }, i) => (
            <article
              key={title}
              className={`step-card tone-${i % 3} reveal reveal-delay-${i} ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="step-header">
                <span className="step-icon" aria-hidden="true">
                  <Icon size={25} />
                </span>
                <span className="step-number">STEP 0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              {to ? (
                <Link to={to} className="step-tag step-tag-link">
                  <ArrowRight size={13} />
                  {hint}
                </Link>
              ) : (
                <span className="step-tag">
                  <ArrowRight size={13} />
                  {hint}
                </span>
              )}
            </article>
          ))}
        </div>

        <div className="steps-footer-cta reveal is-visible">
          <div>
            <h3>Admissions Open 2027</h3>
            <p>
              Start your application on the official SRM TRP Engineering College
              admissions portal and track every step online.
            </p>
          </div>
          <a
            href="https://apply.trp.srmtrichy.edu.in/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-white"
          >
            Start Application
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
