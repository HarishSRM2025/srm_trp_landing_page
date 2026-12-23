import { useState } from 'react';
import { ArrowUpRight, ChevronDown, HelpCircle, Mail, Phone } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const faqs = [
  {
    q: 'What is the TNEA counselling code for SRM TRP Engineering College?',
    a: 'The official TNEA counselling code for SRM TRP Engineering College, Tiruchirappalli is 3795.',
  },
  {
    q: 'Which programmes are offered at SRM TRP Engineering College?',
    a: 'We offer 8 undergraduate programmes (B.E. Civil, CSE, CSE (AI & ML), EEE, ECE, Mechanical; B.Tech. AI & Data Science and IT), 3 postgraduate programmes (M.E. VLSI Design, M.E. Thermal Engineering, and MBA), and M.S (Research) / Ph.D. tracks in ECE, Mechanical Engineering, and Physics.',
  },
  {
    q: 'What is the eligibility criteria for UG (B.E. / B.Tech.) admission?',
    a: 'As per AICTE, Govt. of Tamil Nadu, and Anna University norms, candidates must pass Higher Secondary (10+2) with Mathematics, Physics, and Chemistry. Lateral entry into the 2nd year is also available for eligible Diploma and B.Sc. (with Mathematics) graduates.',
  },
  {
    q: 'How can I apply for Admissions 2027?',
    a: 'Visit the official admissions portal at apply.trp.srmtrichy.edu.in, register with your mobile number (OTP) and email, complete the required documentation, attend review/counselling, and confirm your seat.',
  },
  {
    q: 'Are scholarships available for international and NRI students?',
    a: 'Yes. SRM TRP offers Chairman – Merit Scholarships (up to 40% for NRI/OCI/PIO students with 70%+ in PCM), Economic Scholarships (up to 75% for SAARC and African students), and Special GCC Region Scholarships.',
  },
  {
    q: 'What support is provided to international students upon arrival?',
    a: 'All programmes are taught in English. Our international student desk assists with offer letters, student visa / e-Visa documentation, post-arrival E-FRRO registration, and hostel accommodation. The campus is easily reachable from Tiruchirappalli International Airport (TRZ).',
  },
  {
    q: 'Is SRM TRP an autonomous and accredited institution?',
    a: 'Yes. SRM TRP Engineering College is an autonomous institution approved by AICTE (New Delhi), affiliated to Anna University (Chennai), and accredited with NAAC ‘A+’ Grade.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [ref, visible] = useReveal({ threshold: 0.08 });

  return (
    <section
      className="section faq-section"
      id="faq"
      aria-label="Frequently Asked Questions"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Help & Guidance"
          title="Frequently Asked Questions"
          subtitle="Quick answers on admissions, TNEA counselling code 3795, courses, scholarships, and international student support."
        />

        <div
          className={`faq-layout reveal ${visible ? 'is-visible' : ''}`}
          ref={ref}
        >
          <div className="faq-list" role="region" aria-label="FAQ list">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article
                  key={item.q}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      id={`faq-btn-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-icon-wrap" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      className="faq-panel"
                    >
                      <p>{item.a}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <aside className="faq-side-card">
            <div className="faq-side-icon" aria-hidden="true">
              <HelpCircle size={26} />
            </div>
            <h3>Still have questions?</h3>
            <p>
              Our admissions helpdesk is ready to guide you through programme
              selection, eligibility, scholarships, and counselling code{' '}
              <strong>3795</strong>.
            </p>
            <div className="faq-side-actions">
              <a
                href="https://apply.trp.srmtrichy.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                Apply Now
                <ArrowUpRight size={15} />
              </a>
              <a
                href="tel:18002022535"
                className="btn btn-outline-navy btn-sm"
              >
                <Phone size={15} aria-hidden="true" />
                Call 1800 202 2535
              </a>
              <a
                href="mailto:helpdesk@trp.srmtrichy.edu.in"
                className="btn btn-outline-navy btn-sm"
              >
                <Mail size={15} aria-hidden="true" />
                helpdesk@trp.srmtrichy.edu.in
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
