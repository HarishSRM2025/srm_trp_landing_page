import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-glow" aria-hidden="true" />

      <div className="container">
        <div className="footer-cta">
          <h2>Ready to Start Your Journey?</h2>
          <p>
            Begin your application process today and take the first step towards
            studying at leading institutions across India.
          </p>
          <div className="footer-cta-actions">
            <a
              className="btn btn-primary"
              href="https://studyinindia.gov.in/"
              target="_blank"
              rel="noreferrer"
            >
              Apply Now
              <ArrowUpRight size={16} />
            </a>
            <Link to="/#benefits" className="btn btn-glass">
              Why SRM TRP
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <div className="footer-brand">
              <BrandMark variant="plate" />
            </div>
            <p>
              Your comprehensive guide to higher education opportunities,
              international admissions, and vibrant campus life in India.
            </p>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/#benefits">Why SRM</Link>
              <Link to="/#steps">Steps to Study</Link>
              <Link to="/#trichy-places">Iconic Places in Trichy</Link>
              <Link to="/#faq">FAQ</Link>
            </div>
          </div>

          <div className="footer-col">
            <h3>Resources</h3>
            <div className="footer-links">
              <Link to="/courses">Courses &amp; Programs</Link>
              <Link to="/#destinations">SRM Tamil Nadu Campuses</Link>
              <Link to="/#events">Events &amp; Webinars</Link>
              <a
                href="https://studyinindia.gov.in/FAQ"
                target="_blank"
                rel="noreferrer"
              >
                Official FAQ
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Contact Us</h3>
            <div className="footer-contact">
              <a
                className="footer-contact-item"
                href="mailto:help.studyinindia@gov.in"
              >
                <Mail size={16} />
                <span>help.studyinindia@gov.in</span>
              </a>
              <a
                className="footer-contact-item"
                href="tel:+911206565065"
              >
                <Phone size={16} />
                <span>+91 120-6565065</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>Ministry of Education, New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Study in India. All rights reserved.</span>
          <span className="footer-tagline">LEARN | DISCOVER | INNOVATE</span>
        </div>
      </div>
    </footer>
  );
}
