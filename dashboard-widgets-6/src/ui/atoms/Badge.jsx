export default function Badge({ variant = 'standard', className = '', ...props }) {
  return <span className={`ui-span ui-${variant} ${className}`} {...props} />;
}
