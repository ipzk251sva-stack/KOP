export default function Card({ variant = 'standard', className = '', ...props }) {
  return <section className={`ui-section ui-${variant} ${className}`} {...props} />;
}
