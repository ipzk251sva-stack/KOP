import Counter from '../components/Counter.jsx';
import Toggle from '../components/Toggle.jsx';
import LaunchesContainer from '../components/LaunchesContainer.jsx';
import { dashboard } from '../data/dashboard.js';

export default function DashboardPage() {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{dashboard.domain}</p>
          <h1>{dashboard.title}</h1>
          <p className="subtitle">{dashboard.subtitle}</p>
        </div>
      </div>

      <LaunchesContainer />

      <div className="widget-grid">
        <Counter {...dashboard.counter} />
        <Toggle {...dashboard.toggle} />
      </div>
    </>
  );
}