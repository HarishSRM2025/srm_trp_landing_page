export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <span className="section-accent-bar" aria-hidden="true" />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
