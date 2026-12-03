export default function Input({ variant = 'standard', className = '', ...props }) {
  return <input className={`ui-input ui-${variant} ${className}`} {...props} />;
}
