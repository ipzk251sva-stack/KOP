import Button from '../ui/atoms/Button.jsx';
import Badge from '../ui/atoms/Badge.jsx';
import Card from '../ui/atoms/Card.jsx';
import LaunchesTable from './LaunchesTable.jsx';

// Presentational: показує один із трьох станів або таблицю.
export default function LaunchesSection({ loading, error, launches, onRetry }) {
  let content;

  if (loading) {
    content = (
      <div className="state state-loading" role="status">
        <Badge className="spinner" aria-hidden="true" />
        Завантаження запусків…
      </div>
    );
  } else if (error) {
    content = (
      <div className="state state-error" role="alert">
        <p>Не вдалося завантажити дані: {error}</p>
        <Button type="button" onClick={onRetry}>Повторити</Button>
      </div>
    );
  } else if (launches.length === 0) {
    content = <p className="state state-empty">За цими фільтрами запусків не знайдено.</p>;
  } else {
    content = <LaunchesTable launches={launches} />;
  }

  return (
    <Card className="widget launches-widget" aria-label="Запуски з API">
      <div className="widget-header">
        <Badge className="widget-number">03</Badge>
        <h2>Запуски з Launch Library 2</h2>
      </div>
      {content}
    </Card>
  );
}