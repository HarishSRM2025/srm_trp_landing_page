import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Globe2,
  HelpCircle,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

const desktopLinks = [
  { label: 'Why SRM', path: '/#benefits', sectionId: 'benefits' },
  { label: 'Steps', path: '/#steps', sectionId: 'steps' },
  { label: 'Campuses', path: '/#destinations', sectionId: 'destinations' },
  { label: 'Trichy', path: '/#trichy-places', sectionId: 'trichy-places' },
  { label: 'International Students', path: '/#international', sectionId: 'international' },
  { label: 'FAQ', path: '/#faq', sectionId: 'faq' },
  { label: 'Events', path: '/#events', sectionId: 'events' },
];

const trackedSectionIds = [
  'benefits',
  'steps',
  'destinations',
  'trichy-places',
  'international',
  'faq',
  'events',
];

const chooseLinks = [
  {
    label: 'Why SRM TRP',
    desc: 'Campus highlights, labs & academic strengths',
    path: '/#benefits',
    icon: Sparkles,
  },
  {
    label: 'SRM TRP Tiruchirappalli',
    desc: 'Explore our campus map & location',
    path: '/#destinations',
    icon: MapPin,
  },
  {
    label: 'Iconic Places in Trichy',
    desc: 'Heritage, landmarks & culture around campus',
    path: '/#trichy-places',
    icon: Globe2,
  },
  {
    label: 'International Students',
    desc: 'TRZ airport gateway, scholarships & visa help',
    path: '/#international',
    icon: Sparkles,
  },
];

const planLinks = [
  {
    label: 'Steps to Study in SRM TRP',
    desc: '6-step admission & counselling flow',
    path: '/#steps',
    icon: ListChecks,
  },
  {
    label: 'FAQ',
    desc: 'Answers on admissions, code 3795 & aid',
    path: '/#faq',
    icon: HelpCircle,
  },
  {
    label: 'Events & Webinars',
    desc: 'Upcoming sessions and updates',
    path: '/#events',
    icon: CalendarClock,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const location = useLocation();
  const navigate = useNavigate();

  const close = () => setOpen(false);

  const handleLogoClick = (e) => {
    close();
    if (location.pathname === '/') {
      e.preventDefault();
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (location.hash) {
        navigate('/', { replace: true });
      }
    }
  };

  const isLinkActive = (item) => {
    if (location.pathname === '/' && item.sectionId) {
      return activeSection === item.sectionId;
    }
    return `${location.pathname}${location.hash}` === item.path;
  };

  const updateIndicator = useCallback(() => {
    const activeEl = activeSection ? linkRefs.current[activeSection] : null;
    if (activeEl && navRef.current) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeSection]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator, location.pathname]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator, { passive: true });
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy section tracking on the Home page
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const updateActiveSection = () => {
      const scrollPos = window.scrollY + 180;
      let current = '';

      for (const id of trackedSectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            current = id;
            break;
          }
        }
      }

      if (window.scrollY < 260) {
        current = '';
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [location.pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) {
        setOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    close();
  }, [location.pathname, location.hash]);

  return (
    <>
      <header className={`site-header is-floating ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Link
            to="/#hero"
            className="sii-brand"
            onClick={handleLogoClick}
            aria-label="SRM TRP Engineering College - Back to top"
          >
            <BrandMark />
          </Link>

          <nav className="desktop-nav" ref={navRef} aria-label="Primary navigation">
            <span
              className="nav-active-pill"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />
            {desktopLinks.map((item) => (
              <Link
                key={item.label}
                ref={(el) => {
                  if (item.sectionId) linkRefs.current[item.sectionId] = el;
                }}
                to={item.path}
                className={`desktop-nav-link ${
                  isLinkActive(item) ? 'is-active' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="nav-counselling-badge" title="TNEA Counselling Code">
              <small>Counselling Code</small>
              <strong>3795</strong>
            </span>
            <a
              className="btn btn-primary btn-sm nav-desktop-cta"
              href="https://apply.trp.srmtrichy.edu.in/"
              target="_blank"
              rel="noreferrer"
            >
              Apply Now
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              className="offcanvas-trigger"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="site-offcanvas"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} />
              <span>Menu</span>
            </button>
          </div>
        </div>
        <div className="nav-scroll-progress-track" aria-hidden="true">
          <span
            className="nav-scroll-progress-fill"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <div
        className={`offcanvas-backdrop ${open ? 'is-open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        id="site-offcanvas"
        className={`offcanvas-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <div className="offcanvas-header">
          <Link to="/#hero" onClick={handleLogoClick} aria-label="SRM TRP Home">
            <BrandMark className="offcanvas-logo" />
          </Link>
          <button
            type="button"
            className="offcanvas-close"
            onClick={close}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="offcanvas-body" aria-label="Main navigation">
          <div className="offcanvas-code-pill">
            <span>TNEA Counselling Code</span>
            <strong>3795</strong>
          </div>

          <div className="offcanvas-group">
            <div className="offcanvas-group-label">Explore SRM TRP</div>
            {chooseLinks.map(({ label, desc, path, icon: Icon }) => (
              <Link
                key={label}
                to={path}
                onClick={close}
                className="offcanvas-link"
              >
                <span className="offcanvas-link-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="offcanvas-link-copy">
                  <strong>{label}</strong>
                  <small>{desc}</small>
                </span>
                <ArrowRight size={15} className="offcanvas-arrow" />
              </Link>
            ))}
          </div>

          <div className="offcanvas-group">
            <div className="offcanvas-group-label">Plan your Studies</div>
            {planLinks.map(({ label, desc, path, icon: Icon }) => (
              <Link
                key={label}
                to={path}
                onClick={close}
                className="offcanvas-link"
              >
                <span className="offcanvas-link-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="offcanvas-link-copy">
                  <strong>{label}</strong>
                  <small>{desc}</small>
                </span>
                <ArrowRight size={15} className="offcanvas-arrow" />
              </Link>
            ))}
          </div>
        </nav>

        <div className="offcanvas-footer">
          <a
            className="btn btn-primary btn-sm offcanvas-apply-btn"
            href="https://apply.trp.srmtrichy.edu.in/"
            target="_blank"
            rel="noreferrer"
          >
            Apply Now
            <ArrowUpRight size={15} />
          </a>
          <div className="offcanvas-contact">
            <a href="mailto:helpdesk@trp.srmtrichy.edu.in">
              <Mail size={14} />
              helpdesk@trp.srmtrichy.edu.in
            </a>
            <a href="tel:18002022535">
              <Phone size={14} />
              1800 202 2535 / 0431-2258947
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
