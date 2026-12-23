import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { useReveal } from '../../hooks/useReveal.js';

const AUTO_INTERVAL_MS = 5000;

const trichyPlaces = [
  {
    id: 'srirangam',
    name: 'Sri Ranganathaswamy Temple',
    area: 'Srirangam',
    tag: 'Heritage Wonder',
    distance: '20 min from campus',
    image: '/images/trichy/srirangam.jpg',
    text: 'One of the largest functioning temple complexes in the world, celebrated for its towering painted gopurams and intricate Dravidian architecture.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Ranganathaswamy+Temple+Srirangam+Trichy',
  },
  {
    id: 'rockfort',
    name: 'Rockfort Ucchi Pillayar Temple',
    area: 'Central Trichy',
    tag: 'Iconic Landmark',
    distance: '25 min from campus',
    image: '/images/trichy/rockfort.jpg',
    text: 'Perched atop an ancient 83-meter rock outcrop offering sweeping panoramic views across Tiruchirappalli and the Cauvery river.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rockfort+Ucchi+Pillayar+Temple+Trichy',
  },
  {
    id: 'kallanai',
    name: 'Kallanai Dam (Grand Anicut)',
    area: 'Cauvery Delta',
    tag: 'Engineering Marvel',
    distance: '35 min from campus',
    image: '/images/trichy/kallanai.jpg',
    text: 'Built over 2,000 years ago across the Cauvery river — one of the world’s oldest water-diversion structures still in active use today.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kallanai+Dam+Grand+Anicut+Trichy',
  },
  {
    id: 'jambukeswarar',
    name: 'Jambukeswarar Temple',
    area: 'Thiruvanaikaval',
    tag: 'Sacred Architecture',
    distance: '22 min from campus',
    image: '/images/trichy/jambukeswarar.jpg',
    text: 'Historic Shiva temple renowned for its peaceful courtyards, ancient stone inscriptions, and sacred architecture dedicated to water.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jambukeswarar+Temple+Thiruvanaikaval+Trichy',
  },
  {
    id: 'mukkombu',
    name: 'Mukkombu (Upper Anaicut)',
    area: 'Cauvery Riverfront',
    tag: 'Nature & Leisure',
    distance: '30 min from campus',
    image: '/images/trichy/mukkombu.jpg',
    text: 'A lush riverfront dam and park where the Cauvery branches into the Kollidam — a favourite weekend escape for students.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mukkombu+Upper+Anaicut+Trichy',
  },
  {
    id: 'lourdes',
    name: 'Our Lady of Lourdes Church',
    area: 'Teppakulam',
    tag: 'Gothic Culture',
    distance: '26 min from campus',
    image: '/images/trichy/lourdes-church.jpg',
    text: 'A striking Gothic-style church overlooking the Teppakulam tank, admired for its soaring white spires and stained-glass interiors.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Our+Lady+of+Lourdes+Church+Tiruchirappalli',
  },
];

export default function TrichyPlaces() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsedRef = useRef(0);
  const [ref, visible] = useReveal({ threshold: 0.08 });

  const activePlace = trichyPlaces[activeIndex];

  const handleSelect = (idx) => {
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (paused) return;

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const delta = now - lastTime;
      lastTime = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= AUTO_INTERVAL_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % trichyPlaces.length);
      } else {
        setProgress(elapsedRef.current / AUTO_INTERVAL_MS);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, activeIndex]);

  const progressStyle = {
    transform: `scaleX(${Math.min(1, Math.max(0, progress))})`,
  };

  return (
    <section
      className="section trichy-places-section"
      id="trichy-places"
      aria-label="Iconic Places in Tiruchirappalli"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Explore Trichy"
          title="Iconic Places in Tiruchirappalli"
          subtitle="Timeless heritage, ancient engineering marvels, and vibrant culture — all within easy reach of the SRM TRP campus."
        />

        <div
          className={`trichy-showcase reveal ${visible ? 'is-visible' : ''}`}
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Featured Interactive Spotlight */}
          <article className="trichy-featured-card">
            <img
              key={activePlace.id}
              src={activePlace.image}
              alt={activePlace.name}
              className="trichy-featured-img"
            />
            <div className="trichy-featured-overlay" aria-hidden="true" />

            <div className="trichy-featured-top">
              <span className="trichy-featured-pill">{activePlace.tag}</span>
              <div className="trichy-featured-top-right">
                <span className="trichy-featured-dist">
                  <Compass size={14} aria-hidden="true" />
                  {activePlace.distance}
                </span>
                <span className="trichy-featured-counter" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(trichyPlaces.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="trichy-featured-content">
              <span className="trichy-featured-area">
                <MapPin size={14} aria-hidden="true" />
                {activePlace.area}, Tiruchirappalli
              </span>
              <h3>{activePlace.name}</h3>
              <p>{activePlace.text}</p>
              <a
                href={activePlace.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-white btn-sm"
              >
                Open on Maps
                <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Auto-advance progress loader */}
            <div className="trichy-loader-track" aria-hidden="true">
              <span className="trichy-loader-fill" style={progressStyle} />
            </div>
          </article>

          {/* Interactive 2x3 Photo Selector Grid */}
          <div
            className="trichy-selector-grid"
            role="listbox"
            aria-label="Select a landmark in Tiruchirappalli"
          >
            {trichyPlaces.map((place, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={place.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`trichy-thumb-card ${isActive ? 'is-active' : ''}`}
                >
                  <img src={place.image} alt={place.name} loading="lazy" />
                  <span className="trichy-thumb-scrim" aria-hidden="true" />
                  <span className="trichy-thumb-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="trichy-thumb-copy">
                    <small>{place.area}</small>
                    <strong>{place.name}</strong>
                  </span>
                  {isActive && (
                    <span className="trichy-thumb-loader" aria-hidden="true">
                      <span className="trichy-loader-fill" style={progressStyle} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
