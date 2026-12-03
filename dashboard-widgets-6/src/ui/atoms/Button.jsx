export default function Button({ variant = 'standard', className = '', ...props }) {
  return <button className={`ui-button ui-${variant} ${className}`} {...props} />;
}
