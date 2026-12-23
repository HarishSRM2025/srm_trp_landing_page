import {
  ArrowRight,
  ArrowUpRight,
  Award,
  FileCheck2,
  Home,
  MapPin,
  Plane,
  PlaneLanding,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const supportPoints = [
  {
    title: 'Global Scholarships',
    text: 'Merit scholarships up to 40% (NRI/OCI/PIO), economic aid up to 75% (SAARC / Africa), and special GCC region support.',
    icon: Award,
    tone: 'gold',
  },
  {
    title: 'Visa & FRRO Support',
    text: 'End-to-end assistance for student visa documentation, offer letters, and post-arrival E-FRRO registration.',
    icon: FileCheck2,
    tone: 'navy',
  },
  {
    title: 'Seamless Airport Access',
    text: 'Direct international flights connect Tiruchirappalli Airport (TRZ) with key hubs across Asia and the Middle East.',
    icon: PlaneLanding,
    tone: 'crimson',
  },
  {
    title: 'English-Medium Campus',
    text: 'All programmes are taught in English, backed by a dedicated international desk and comfortable hostel facilities.',
    icon: Home,
    tone: 'green',
  },
];

export default function InternationalStudents() {
  const [ref, visible] = useReveal({ threshold: 0.08 });

  return (
    <section
      className="section intl-section"
      id="international"
      aria-label="International Students at SRM TRP"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Global Admissions"
          title="Welcome, International Students"
          subtitle="From direct flights into Tiruchirappalli International Airport to scholarships and campus onboarding, we make studying in India effortless."
        />

        <div
          className={`intl-layout reveal ${visible ? 'is-visible' : ''}`}
          ref={ref}
        >
          {/* Trichy International Airport Photo Showcase */}
          <figure className="intl-media-card">
            <img
              src="/images/trichy/trichy-airport.jpg"
              alt="Tiruchirappalli International Airport (TRZ) New Integrated Terminal Building"
              loading="lazy"
            />
            <div className="intl-media-scrim" aria-hidden="true" />

            <div className="intl-media-top">
              <span className="intl-airport-pill">
                <Plane size={14} aria-hidden="true" />
                TRZ · International Airport
              </span>
            </div>

            <figcaption className="intl-media-caption">
              <span className="intl-media-loc">
                <MapPin size={14} aria-hidden="true" />
                Tiruchirappalli International Airport
              </span>
              <strong>Your Direct Gateway to SRM TRP</strong>
              <p>
                Conveniently connected to the NH 45 Irungalur campus, making
                international arrivals smooth for students and families.
              </p>
            </figcaption>
          </figure>

          {/* International Student Support Grid */}
          <div className="intl-content">
            <div className="intl-points-grid">
              {supportPoints.map(({ title, text, icon: Icon, tone }) => (
                <article className={`intl-point-card tone-${tone}`} key={title}>
                  <div className="intl-point-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className="intl-actions">
              <a
                href="https://apply.trp.srmtrichy.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Apply Now
                <ArrowUpRight size={16} />
              </a>
              <Link to="/courses" className="btn btn-outline-navy">
                Explore Programmes
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
