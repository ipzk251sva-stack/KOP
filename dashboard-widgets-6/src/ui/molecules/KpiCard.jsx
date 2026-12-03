import Badge from '../../ui/atoms/Badge.jsx';
/** Presentational-компонент: не має стану, дані надходять лише через props. */
export default function KpiCard({ title, value, change, trend = 'neutral', description }) {
  return (
    <article className="kpi-card" aria-label={title}>
      <div className="kpi-heading"><h2>{title}</h2><Badge className="kpi-symbol" aria-hidden="true">↗</Badge></div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-bottom"><Badge className={`change change--${trend}`}>{change}</Badge><p>{description}</p></div>
    </article>
  );
}
