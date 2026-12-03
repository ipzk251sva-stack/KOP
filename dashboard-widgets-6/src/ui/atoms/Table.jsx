export default function Table({ variant = 'standard', className = '', ...props }) {
  return <table className={`ui-table ui-${variant} ${className}`} {...props} />;
}
