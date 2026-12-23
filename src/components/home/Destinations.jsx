import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  MapPin,
  Navigation,
} from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import {
  INDIA_MAP_VIEW,
  INDIA_OTHER_STATES,
  TAMIL_NADU_PATH,
} from '../../data/indiaMapPaths.js';
import {
  TN_DISTRICTS,
  TN_MAP_VIEW,
  TN_TRICHY_PIN,
} from '../../data/tnDistrictPaths.js';

const CYCLE_MS = 16000; // 3s India + 1.6s zoom in + 10s TN hold + 1.4s zoom out
const T_INDIA_END = 3000;
const T_ZOOM_IN_END = 4600;
const T_TN_END = 14600;

function easeInOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

const campus = {
  id: 'trichy',
  name: 'SRM TRP, Tiruchirappalli',
  region: 'NH 45, Irungalur',
  description:
    'SRM TRP Engineering College is an autonomous institution approved by AICTE, New Delhi, NAAC A+ accredited, and affiliated to Anna University, Chennai. Located on NH 45, Irungalur, Tiruchirappalli, the green eco-friendly campus combines state-of-the-art labs, a HiTech library, and strong global placements.',
  highlights: ['Autonomous Institution', 'NAAC A+ Grade', 'NH 45, Irungalur'],
  mapUrl: 'https://maps.app.goo.gl/5bsoxBNDEFRMM4yA9',
  websiteUrl: 'https://trp.srmtrichy.edu.in/',
};

export default function Destinations() {
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef(performance.now());
  const [layoutRef, layoutVisible] = useReveal({ threshold: 0.08 });

  useEffect(() => {
    let rafId;
    startTimeRef.current = performance.now();

    const tick = (now) => {
      setElapsed((now - startTimeRef.current) % CYCLE_MS);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleZoomToTamilNadu = () => {
    if (elapsed < T_INDIA_END) {
      startTimeRef.current = performance.now() - T_INDIA_END;
      setElapsed(T_INDIA_END);
    }
  };

  // Compute smooth 60fps zoom/fade values for both map layers
  let indiaOpacity = 1;
  let indiaScale = 1;
  let tnOpacity = 0;
  let tnScale = 0.28;
  let pinOpacity = 0;
  let pinBounceY = 0;
  let ringProgress = 0;

  if (elapsed < T_INDIA_END) {
    // Stage 1: Full India outline with Tamil Nadu highlighted (0s - 2s)
    indiaOpacity = 1;
    indiaScale = 1;
    tnOpacity = 0;
    tnScale = 0.28;
  } else if (elapsed < T_ZOOM_IN_END) {
    // Zoom-in transition: India -> Tamil Nadu (2s - 3.4s)
    const p = easeInOutCubic((elapsed - T_INDIA_END) / (T_ZOOM_IN_END - T_INDIA_END));
    indiaOpacity = Math.max(0, 1 - p * 1.15);
    indiaScale = 1 + p * 2.8;
    tnOpacity = Math.min(1, p * 1.1);
    tnScale = 0.28 + p * 0.72;
    pinOpacity = p > 0.6 ? (p - 0.6) / 0.4 : 0;
  } else if (elapsed < T_TN_END) {
    // Stage 2: Tamil Nadu district map highlighting Trichy + teardrop pin (3.4s - 13.4s)
    indiaOpacity = 0;
    indiaScale = 3.8;
    tnOpacity = 1;
    tnScale = 1;
    pinOpacity = 1;
    pinBounceY = Math.sin((elapsed / 1000) * 3.1) * -3.5;
    ringProgress = (elapsed % 1800) / 1800;
  } else {
    // Zoom-out transition: Tamil Nadu -> India (13.4s - 14.6s)
    const p = easeInOutCubic((elapsed - T_TN_END) / (CYCLE_MS - T_TN_END));
    indiaOpacity = Math.min(1, p * 1.15);
    indiaScale = 3.8 - p * 2.8;
    tnOpacity = Math.max(0, 1 - p * 1.15);
    tnScale = 1 - p * 0.72;
    pinOpacity = Math.max(0, 1 - p * 2.2);
  }

  const ringScale = 0.55 + ringProgress * 1.45;
  const ringOpacity = (1 - ringProgress) * 0.55 * pinOpacity;

  return (
    <section className="section destinations-section" id="destinations">
      <div className="container">
        <SectionTitle
          eyebrow="Campus Location"
          title="Find Us in Tamil Nadu"
          subtitle="From India to Tamil Nadu to Tiruchirappalli — discover SRM TRP Engineering College on NH 45, Irungalur."
        />

        <div
          className={`destination-layout reveal ${layoutVisible ? 'is-visible' : ''}`}
          ref={layoutRef}
        >
          <div
            className="tamil-map india-zoom-map"
            aria-label="Animated map highlighting Tamil Nadu in India, zooming to highlight Tiruchirappalli district and the SRM TRP location pin"
          >
            <div className="map-grid-bg" aria-hidden="true" />

            <div className="map-heading">
              <span>
                <Navigation size={14} />
                {tnOpacity > 0.5 ? 'TAMIL NADU · TRICHY' : 'INDIA · TAMIL NADU'}
              </span>
              <small>10.9° N &nbsp; 78.7° E</small>
            </div>

            <div className="india-crossfade-stage">
              {/* Layer 1: Full India Map with Tamil Nadu highlighted inside */}
              <div
                className="map-raf-layer map-raf-india"
                style={{
                  opacity: indiaOpacity,
                  transform: `scale(${indiaScale.toFixed(3)})`,
                  visibility: indiaOpacity <= 0.01 ? 'hidden' : 'visible',
                  pointerEvents: elapsed < T_INDIA_END ? 'auto' : 'none',
                }}
              >
                <svg
                  className="map-seq-svg"
                  viewBox={`0 0 ${INDIA_MAP_VIEW.width} ${INDIA_MAP_VIEW.height}`}
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id="india-base-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1b2345" />
                      <stop offset="55%" stopColor="#141b38" />
                      <stop offset="100%" stopColor="#0f152c" />
                    </linearGradient>
                    <linearGradient id="tn-highlight-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff085" />
                      <stop offset="55%" stopColor="#f0d73d" />
                      <stop offset="100%" stopColor="#d9b61a" />
                    </linearGradient>
                  </defs>

                  {INDIA_OTHER_STATES.map((state) => (
                    <path
                      key={state.name}
                      d={state.d}
                      className="map-india-state"
                    />
                  ))}

                  {/* Tamil Nadu highlighted inside India — click to zoom immediately */}
                  <path
                    d={TAMIL_NADU_PATH}
                    className="map-india-tn-highlight is-clickable"
                    role="button"
                    tabIndex={0}
                    aria-label="Click Tamil Nadu to zoom in to SRM TRP, Tiruchirappalli"
                    onClick={handleZoomToTamilNadu}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleZoomToTamilNadu();
                      }
                    }}
                  />
                </svg>
              </div>

              {/* Layer 2: Tamil Nadu District Map with Tiruchirappalli highlighted + Teardrop Location Pin */}
              <div
                className="map-raf-layer map-raf-tn"
                style={{
                  opacity: tnOpacity,
                  transform: `scale(${tnScale.toFixed(3)})`,
                  visibility: tnOpacity <= 0.01 ? 'hidden' : 'visible',
                }}
              >
                <svg
                  className="map-seq-svg"
                  viewBox={`0 0 ${TN_MAP_VIEW.width} ${TN_MAP_VIEW.height}`}
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Tamil Nadu map highlighting Tiruchirappalli district with a location pin for SRM TRP Engineering College"
                >
                  <defs>
                    <linearGradient id="tn-navy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#253063" />
                      <stop offset="55%" stopColor="#1c254f" />
                      <stop offset="100%" stopColor="#141b38" />
                    </linearGradient>
                    <linearGradient id="trichy-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff085" />
                      <stop offset="55%" stopColor="#f0d73d" />
                      <stop offset="100%" stopColor="#d9b61a" />
                    </linearGradient>
                    <filter id="loc-pin-shadow" x="-60%" y="-60%" width="220%" height="220%">
                      <feDropShadow
                        dx="0"
                        dy="4"
                        stdDeviation="3.5"
                        floodColor="#141b38"
                        floodOpacity="0.4"
                      />
                    </filter>
                  </defs>

                  {TN_DISTRICTS.map((dist) => (
                    <path
                      key={dist.name}
                      d={dist.d}
                      className={
                        dist.isTrichy
                          ? 'map-tn-trichy-district'
                          : 'map-tn-district'
                      }
                    />
                  ))}

                  {/* Teardrop Location Pin pointing right at SRM TRP, Tiruchirappalli */}
                  <g
                    transform={`translate(${TN_TRICHY_PIN.x} ${TN_TRICHY_PIN.y})`}
                    style={{ opacity: pinOpacity }}
                  >
                    <ellipse
                      cx="0"
                      cy="0"
                      rx={18 * ringScale}
                      ry={6.5 * ringScale}
                      fill="rgba(160, 42, 32, 0.35)"
                      style={{ opacity: ringOpacity }}
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="7"
                      ry="2.6"
                      className="map-pin-ground-shadow"
                    />

                    <g
                      transform={`translate(0 ${pinBounceY.toFixed(2)})`}
                      filter="url(#loc-pin-shadow)"
                    >
                      <path
                        d="M0 0 C-2 -6 -16 -18 -16 -30 A16 16 0 1 1 16 -30 C16 -18 2 -6 0 0 Z"
                        fill="#a02a20"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      <circle cx="0" cy="-30" r="6" fill="#ffffff" />
                      <circle cx="0" cy="-30" r="2.8" fill="#a02a20" />
                    </g>

                    <g className="map-pin-label-pill" transform="translate(22 -46)">
                      <rect
                        x="0"
                        y="0"
                        width="124"
                        height="38"
                        rx="10"
                        ry="10"
                        fill="#a02a20"
                        stroke="#f0d73d"
                        strokeWidth="1.8"
                      />
                      <text x="12" y="16" className="map-pin-label-title">
                        SRM TRP
                      </text>
                      <text x="12" y="29" className="map-pin-label-sub">
                        Tiruchirappalli
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            <div className="map-legend">
              <div className="legend-group">
                <span className="legend-item">
                  <i className="is-gold-legend" /> Tamil Nadu / Trichy District
                </span>
                <span className="legend-item">
                  <i className="is-red" /> SRM TRP Campus
                </span>
              </div>
            </div>
          </div>

          <div className="destination-list">
            <div className="location-card campus-navy is-active">
              <span className="location-icon" aria-hidden="true">
                <MapPin size={22} />
              </span>
              <div className="location-body">
                <div className="location-meta">
                  <span>SRM Campus</span>
                  <span className="location-badge">{campus.region}</span>
                </div>
                <h3>{campus.name}</h3>
                <p>{campus.description}</p>
                <div className="location-tags">
                  {campus.highlights.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="location-actions-row">
                  <a
                    className="location-link"
                    href={campus.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={15} />
                    Open Location
                    <ArrowRight size={14} />
                  </a>
                  <a
                    className="location-link is-website"
                    href={campus.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe2 size={15} />
                    Visit Website
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="map-helper-note">
              <Compass size={18} />
              <span>
                Connected by air, rail, and highway corridors across Tamil Nadu
                for convenient international student travel.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
