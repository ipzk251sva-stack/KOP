import { useTheme } from '../context/ThemeContext.jsx';

export default function Toggle({ title, description }) {
  const { theme, toggleTheme } = useTheme();
  const enabled = theme === 'dark';

  return (
    <section className={`widget theme-widget ${enabled ? 'theme-widget--dark' : ''}`} aria-label={title}>
      <div className="widget-header"><span className="widget-number">02</span><h2>{title}</h2></div>
      <p className="widget-description">{description}</p>
      <div className="theme-controls">
        <div className="theme-mode">
          <span className="mode-icon" aria-hidden="true">{enabled ? '☾' : '☀'}</span>
          <div>
            <strong>{enabled ? 'Темний режим' : 'Світлий режим'}</strong>
            <p>Тема спільна для всіх сторінок</p>
          </div>
        </div>
        <button
          className="switch"
          type="button"
          role="switch"
          aria-label="Темний режим"
          aria-checked={enabled}
          onClick={toggleTheme}
        >
          <span />
        </button>
      </div>
      <p className="theme-hint" aria-live="polite">
        {enabled ? 'Темний фон і світлий текст активні.' : 'Світлий фон і темний текст активні.'}
      </p>
    </section>
  );
}