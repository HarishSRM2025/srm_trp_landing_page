import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Globe2, MapPin, Navigation } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const TN_PATH =
  'M350.8 22.0 L355.0 22.6 L358.0 26.8 L362.8 25.0 L370.0 39.4 L359.8 87.6 L350.8 112.8 L334.5 134.5 L329.7 148.3 L326.7 148.9 L322.5 144.1 L317.7 144.7 L310.5 155.6 L310.5 158.0 L323.1 166.4 L326.7 172.4 L325.5 191.0 L329.7 225.9 L320.7 236.2 L330.9 247.6 L332.7 286.1 L297.8 285.5 L289.4 288.5 L284.6 295.1 L284.0 309.0 L254.5 348.1 L253.3 358.3 L258.7 366.1 L258.1 370.3 L214.2 384.8 L196.8 395.0 L193.2 398.6 L187.7 428.7 L180.5 443.7 L170.3 454.5 L140.8 470.2 L130.0 470.2 L107.7 460.6 L113.1 457.5 L116.8 445.5 L122.8 440.1 L118.6 432.3 L120.4 407.6 L115.6 401.0 L121.6 393.8 L128.2 375.7 L133.0 362.5 L132.4 356.5 L128.8 354.1 L126.4 345.7 L118.6 346.3 L124.0 322.2 L122.8 293.9 L113.1 283.1 L107.7 283.1 L95.1 292.7 L90.3 289.7 L89.1 281.9 L93.3 255.4 L86.7 241.6 L78.9 235.6 L81.9 222.3 L74.0 210.9 L63.8 209.7 L65.0 204.9 L60.2 202.5 L59.6 196.5 L42.8 189.8 L42.8 184.4 L53.6 183.2 L60.2 177.2 L68.0 179.0 L70.4 183.2 L89.1 183.2 L92.7 180.2 L95.1 171.2 L101.1 167.0 L108.9 167.6 L113.1 170.6 L122.2 166.4 L140.2 168.8 L145.6 159.2 L161.9 153.7 L166.1 145.9 L166.7 139.3 L161.3 129.7 L149.8 126.1 L156.5 117.7 L154.7 100.8 L165.5 93.6 L173.3 81.0 L187.7 84.6 L195.0 82.2 L211.2 94.2 L222.0 97.8 L237.1 84.0 L238.3 66.5 L240.7 64.1 L252.1 61.1 L265.3 61.7 L273.8 65.3 L284.0 64.1 L300.8 52.7 L302.6 40.0 L330.9 50.9 L333.3 46.7 L342.9 41.3 Z';

const SHOW_RAMAPURAM = false;

const allCampuses = [
  {
    id: 'ramapuram',
    name: 'Ramapuram',
    region: 'Chennai',
    colorClass: 'campus-red',
    accent: '#a02a20',
    pin: { x: 356, y: 66 },
    description:
      'A lively Chennai neighbourhood with a strong student community, modern academic blocks, and convenient connectivity across the metropolitan city.',
    highlights: ['Metro City Access', 'Active Student Life'],
    query: 'SRM Ramapuram, Chennai, Tamil Nadu',
  },
  {
    id: 'trichy',
    name: 'SRM TRP, Tiruchirappalli',
    region: 'NH 45, Irungalur',
    colorClass: 'campus-navy',
    accent: '#a02a20',
    pin: { x: 243, y: 252 },
    description:
      'SRM TRP Engineering College is an autonomous institution approved by AICTE, New Delhi, NAAC A+ accredited, and affiliated to Anna University, Chennai. Located on NH 45, Irungalur, Tiruchirappalli, the green eco-friendly campus combines state-of-the-art labs, a HiTech library, and strong global placements.',
    highlights: ['Autonomous Institution', 'NAAC A+ Grade', 'NH 45, Irungalur'],
    mapUrl: 'https://maps.app.goo.gl/5bsoxBNDEFRMM4yA9',
    websiteUrl: 'https://trp.srmtrichy.edu.in/',
    query: 'SRM TRP Engineering College, Tiruchirappalli, Tamil Nadu',
  },
];

const campuses = SHOW_RAMAPURAM
  ? allCampuses
  : allCampuses.filter((campus) => campus.id !== 'ramapuram');

export default function Destinations() {
  const [selectedId, setSelectedId] = useState('trichy');
  const [layoutRef, layoutVisible] = useReveal({ threshold: 0.08 });

  return (
    <section className="section destinations-section" id="destinations">
      <div className="container">
        <SectionTitle
          eyebrow="Campus Location"
          title="Find Us in Tamil Nadu"
          subtitle={
            SHOW_RAMAPURAM
              ? 'Two vibrant campuses. One remarkable student experience. Click any marker or button to highlight the campus.'
              : 'Discover our vibrant Tiruchirappalli campus in the heart of Tamil Nadu.'
          }
        />

        <div className={`destination-layout reveal ${layoutVisible ? 'is-visible' : ''}`} ref={layoutRef}>
          <div
            className="tamil-map"
            aria-label={
              SHOW_RAMAPURAM
                ? 'Interactive map of Tamil Nadu marking Ramapuram and Tiruchirappalli'
                : 'Interactive map of Tamil Nadu marking Tiruchirappalli'
            }
          >
            <div className="map-grid-bg" aria-hidden="true" />

            <div className="map-heading">
              <span>
                <Navigation size={14} />
                TAMIL NADU, INDIA
              </span>
              <small>11.1° N &nbsp; 78.7° E</small>
            </div>

            <div className="tamil-outline-wrap">
              <div className="tamil-stage">
                <svg
                  className="tamil-outline"
                  viewBox="0 0 420 500"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Accurate outline map of Tamil Nadu showing Ramapuram and Tiruchirappalli campuses"
                >
                  <defs>
                    <linearGradient id="tn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#253063" />
                      <stop offset="55%" stopColor="#1c254f" />
                      <stop offset="100%" stopColor="#141b38" />
                    </linearGradient>
                    <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#141b38" floodOpacity="0.28" />
                    </filter>
                  </defs>

                  <path
                    className="tamil-shape-shadow"
                    d={TN_PATH}
                    transform="translate(7, 7)"
                  />

                  <path className="tamil-shape-fill" d={TN_PATH} />

                  {SHOW_RAMAPURAM && (
                    <path
                      className="map-route"
                      d="M356 66 Q 286 152 243 252"
                    />
                  )}

                  {campuses.map((campus) => {
                    const isActive = selectedId === campus.id;
                    return (
                      <g
                        key={campus.id}
                        className={`map-pin-btn ${isActive ? 'is-active' : ''}`}
                        style={{ color: campus.accent }}
                        onClick={() => setSelectedId(campus.id)}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`Select ${campus.name} campus`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(campus.id);
                          }
                        }}
                      >
                        <circle
                          className="map-pin-halo"
                          cx={campus.pin.x}
                          cy={campus.pin.y}
                          r={isActive ? 22 : 13}
                        />
                        {isActive && (
                          <circle
                            className="map-pin-ring"
                            cx={campus.pin.x}
                            cy={campus.pin.y}
                            r={16}
                          />
                        )}
                        <circle
                          className="map-pin-outer"
                          cx={campus.pin.x}
                          cy={campus.pin.y}
                          r={isActive ? 11 : 8.5}
                          filter="url(#pin-shadow)"
                        />
                        <circle
                          className="map-pin-inner"
                          cx={campus.pin.x}
                          cy={campus.pin.y}
                          r={isActive ? 5 : 3.5}
                        />
                      </g>
                    );
                  })}
                </svg>

                {SHOW_RAMAPURAM && (
                  <button
                    type="button"
                    className={`map-marker-chip ramapuram ${
                      selectedId === 'ramapuram' ? 'is-active' : ''
                    }`}
                    aria-pressed={selectedId === 'ramapuram'}
                    onClick={() => setSelectedId('ramapuram')}
                  >
                    <span className="chip-dot is-red" aria-hidden="true" />
                    <span className="chip-copy">
                      <b>Ramapuram</b>
                      <small>Chennai</small>
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  className={`map-marker-chip trichy is-trp-theme ${
                    selectedId === 'trichy' ? 'is-active' : ''
                  }`}
                  aria-pressed={selectedId === 'trichy'}
                  onClick={() => setSelectedId('trichy')}
                >
                  <span className="chip-dot is-red" aria-hidden="true" />
                  <span className="chip-copy">
                    <b>SRM TRP</b>
                    <small>Tiruchirappalli</small>
                  </span>
                </button>
              </div>
            </div>

            <div className="map-legend">
              <div className="legend-group">
                {SHOW_RAMAPURAM && (
                  <span className="legend-item">
                    <i className="is-red" /> Ramapuram
                  </span>
                )}
                <span className="legend-item">
                  <i className="is-red" /> SRM TRP, Tiruchirappalli
                </span>
              </div>
              <span>Click pin to highlight</span>
            </div>
          </div>

          <div className="destination-list">
            {campuses.map((campus) => {
              const isActive = selectedId === campus.id;
              return (
                <div
                  key={campus.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(campus.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(campus.id);
                    }
                  }}
                  className={`location-card ${campus.colorClass} ${
                    isActive ? 'is-active' : ''
                  }`}
                >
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
                        href={
                          campus.mapUrl ||
                          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            campus.query
                          )}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MapPin size={15} />
                        Open Location
                        <ArrowRight size={14} />
                      </a>
                      {campus.websiteUrl && (
                        <a
                          className="location-link is-website"
                          href={campus.websiteUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Globe2 size={15} />
                          Visit Website
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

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
