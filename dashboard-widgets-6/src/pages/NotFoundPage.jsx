import Card from '../ui/atoms/Card.jsx';
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <Card className="widget">
      <h2>Сторінку не знайдено</h2>
      <p className="widget-description">Такої адреси в дашборді немає.</p>
      <Link to="/" className="text-button">Перейти на головну</Link>
    </Card>
  );
}