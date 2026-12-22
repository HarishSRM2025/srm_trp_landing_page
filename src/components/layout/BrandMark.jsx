export default function BrandMark({ variant = 'default', className = '' }) {
  return (
    <span
      className={`brand-logo ${
        variant === 'plate' ? 'brand-logo-plate' : ''
      } ${className}`.trim()}
    >
      <img
        src="/images/logo.png"
        alt="SRM TRP Engineering College, Tiruchirappalli"
      />
    </span>
  );
}
