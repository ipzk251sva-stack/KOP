import Button from '../ui/atoms/Button.jsx';
import Badge from '../ui/atoms/Badge.jsx';
import Card from '../ui/atoms/Card.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Toggle({ title, description }) {
  const { theme, toggleTheme } = useTheme();
  const enabled = theme === 'dark';

  return (
    <Card className={`widget theme-widget ${enabled ? 'theme-widget--dark' : ''}`} aria-label={title}>
      <div className="widget-header"><Badge className="widget-number">02</Badge><h2>{title}</h2></div>
      <p className="widget-description">{description}</p>
      <div className="theme-controls">
        <div className="theme-mode">
          <Badge className="mode-icon" aria-hidden="true">{enabled ? '☾' : '☀'}</Badge>
          <div>
            <strong>{enabled ? 'Темний режим' : 'Світлий режим'}</strong>
            <p>Тема спільна для всіх сторінок</p>
          </div>
        </div>
        <Button
          className="switch"
          type="button"
          role="switch"
          aria-label="Темний режим"
          aria-checked={enabled}
          onClick={toggleTheme}
        >
          <Badge />
        </Button>
      </div>
      <p className="theme-hint" aria-live="polite">
        {enabled ? 'Темний фон і світлий текст активні.' : 'Світлий фон і темний текст активні.'}
      </p>
    </Card>
  );
}