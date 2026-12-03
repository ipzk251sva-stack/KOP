import Select from '../ui/atoms/Select.jsx';
import Badge from '../ui/atoms/Badge.jsx';
import Card from '../ui/atoms/Card.jsx';
import { useDashboard } from '../store.js';
export default function AgencyChart({ launches }) {
  const chart = useDashboard(s => s.chart);
  const setChart = useDashboard(s => s.setChart);
  const counts = new Map();
  for (const { provider } of launches) counts.set(provider, (counts.get(provider) ?? 0) + 1);
  const rows = [...counts].sort((a,b) => b[1]-a[1]);
  const peak = Math.max(1,...counts.values());
  let offset = 0;
  return <Card className="widget"><h2>Запуски за агенціями</h2>
    <label>Тип графіка <Select value={chart} onChange={e => setChart(e.target.value)}>
      <option value="bar">Стовпчики</option><option value="pie">Кругова діаграма</option></Select></label>
    {!rows.length && <p>Немає запусків за вибраними фільтрами.</p>}
    {chart === 'pie' && rows.length > 0 && <svg width="140" height="140" viewBox="0 0 40 40" aria-label="Частки агенцій" role="img">{rows.map(([name,n],i) => {
      const share = 100*n/launches.length;
      const start = offset;
      offset += share;
      return <circle key={name} cx="20" cy="20" r="15" fill="none" pathLength="100" strokeWidth="8" stroke={color(i)} strokeDasharray={share+' '+(100-share)} strokeDashoffset={-start}><title>{name}: {n}</title></circle>;
    })}</svg>}
    <ul>{rows.map(([name,n],i) => <li key={name}><Badge style={{color:color(i)}}>●</Badge> {name} · {n} {chart === 'bar' && <meter value={n} max={peak}/>}</li>)}</ul>
  </Card>;
}
function color(index) { return 'hsl('+((index*137)%360)+' 65% 48%)'; }
