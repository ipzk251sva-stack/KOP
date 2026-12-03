export default function Select({ variant = 'standard', className = '', ...props }) {
  return <select className={`ui-select ui-${variant} ${className}`} {...props} />;
}
