import Button from '../ui/atoms/Button.jsx';
import Badge from '../ui/atoms/Badge.jsx';
import Card from '../ui/atoms/Card.jsx';
import { useState } from 'react';
import { clampValue } from '../utils/widgets.js';

export default function Counter({ title, description, initialValue = 0, min = 0, max = 100, step = 1, unit = '' }) {
  const [value, setValue] = useState(() => clampValue(initialValue, min, max));

  function adjustValue(direction) {
    setValue((previous) => clampValue(previous + direction * step, min, max));
  }

  function resetValue() {
    setValue(clampValue(initialValue, min, max));
  }

  return (
    <Card className="widget" aria-label={title}>
      <div className="widget-header"><Badge className="widget-number">01</Badge><h2>{title}</h2></div>
      <p className="widget-description">{description}</p>
      <div className="counter-controls">
        <Button className="step-button" type="button" aria-label="Зменшити значення" disabled={value <= min} onClick={() => adjustValue(-1)}>−</Button>
        <div className="counter-reading"><output aria-live="polite" aria-label="Поточне значення">{value}</output><Badge>{unit}</Badge></div>
        <Button className="step-button" type="button" aria-label="Збільшити значення" disabled={value >= max} onClick={() => adjustValue(1)}>+</Button>
      </div>
      <div className="widget-bottom"><Badge>Діапазон {min}–{max}</Badge><Button className="text-button" type="button" onClick={resetValue}>Скинути</Button></div>
    </Card>
  );
}
