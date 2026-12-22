import { useState } from 'react';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  Compass,
  Users,
  Video,
} from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const upcomingTopics = [
  {
    icon: Video,
    title: 'SRM TRP Virtual Campus Sessions',
    desc: 'Live walkthroughs of engineering labs, HiTech library, hostels, and student clubs at Irungalur.',
  },
  {
    icon: Users,
    title: '2027 Admissions & Scholarship Q&A',
    desc: 'Direct guidance on UG/PG eligibility, OTP registration, and merit & international scholarships.',
  },
  {
    icon: Compass,
    title: 'HORIZON-XT Hackathons & Campus Fests',
    desc: 'Upcoming innovation challenges, cultural nights, and industry connect events at SRM TRP.',
  },
];

export default function Events() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [panelRef, panelVisible] = useReveal({ threshold: 0.1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="section events-section" id="events">
      <div className="container">
        <SectionTitle
          eyebrow="SRM TRP Updates"
          title="Upcoming Events & Webinars"
          subtitle="Stay connected with SRM TRP Engineering College orientation sessions, HORIZON-XT innovation events, and 2027 admission webinars."
        />

        <div className={`events-panel reveal ${panelVisible ? 'is-visible' : ''}`} ref={panelRef}>
          <div className="events-copy">
            <span className="events-pill">
              <CalendarClock size={14} />
              Admissions Open 2027
            </span>
            <h3>Get notified about upcoming SRM TRP sessions</h3>
            <p>
              Join interactive webinars hosted by SRM TRP Engineering College
              faculty and admissions counsellors to explore programmes,
              scholarships, and campus life in Tiruchirappalli.
            </p>

            {subscribed ? (
              <div className="notify-success" role="status">
                <CheckCircle2 size={18} />
                <span>
                  Thanks for your interest! Check back here and on the official
                  portal for event announcements.
                </span>
              </div>
            ) : (
              <form className="notify-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for event updates"
                />
                <button type="submit" className="btn btn-primary">
                  <BellRing size={16} />
                  Notify Me
                </button>
              </form>
            )}
          </div>

          <div className="events-topics">
            {upcomingTopics.map(({ icon: Icon, title, desc }) => (
              <div className="topic-card" key={title}>
                <span className="topic-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <div>
                  <b>{title}</b>
                  <span>{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
