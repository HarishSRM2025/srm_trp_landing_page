import { Building2, FlaskConical, Globe2, Handshake } from 'lucide-react';
import { useCountUp, useReveal } from '../../hooks/useReveal.js';

function StatBlock({ icon: Icon, tone, value, suffix, label, formatNumber = true }) {
  const [ref, visible] = useReveal({ threshold: 0.2 });
  const count = useCountUp(value, 1100, visible);
  const display = formatNumber ? count.toLocaleString('en-US') : count;

  return (
    <div className="stat-item" ref={ref}>
      <span className={`stat-icon stat-icon-${tone}`} aria-hidden="true">
        <Icon size={22} />
      </span>
      <div>
        <strong>
          {display}
          {suffix}
        </strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

export default function HomeStats() {
  return (
    <section className="stats-section" id="courses" aria-label="SRM TRP key statistics">
      <div className="container">
        <div className="stats-card">
          <StatBlock
            icon={FlaskConical}
            tone="navy"
            value={129}
            suffix="+"
            label="Patents Filed"
            formatNumber={false}
          />
          <StatBlock
            icon={Handshake}
            tone="crimson"
            value={40}
            suffix="+"
            label="Industry Partnerships"
            formatNumber={false}
          />
          <StatBlock
            icon={Building2}
            tone="green"
            value={150}
            suffix="+"
            label="Major Recruiters"
            formatNumber={false}
          />
          <StatBlock
            icon={Globe2}
            tone="gold"
            value={10}
            suffix="+"
            label="Global Collaborations"
            formatNumber={false}
          />
        </div>
      </div>
    </section>
  );
}
