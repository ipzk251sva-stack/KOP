import Card from '../ui/atoms/Card.jsx';
import AgencyChart from './AgencyChart.jsx';
import { useMemo } from 'react';
import useDebounce from '../hooks/useDebounce.js';
import useFetch from '../hooks/useFetch.js';
import { fetchLaunches } from '../api/launchLibrary.js';
import { useFilters } from '../context/FiltersContext.jsx';
import { computeLiveKpis } from '../utils/liveStats.js';
import { formatDate } from '../utils/format.js';
import KpiCard from './KpiCard.jsx';
import LaunchFilters from './LaunchFilters.jsx';
import LaunchesSection from './LaunchesSection.jsx';

export default function LaunchesContainer() {
  const { filters } = useFilters();
  const debouncedFilters = useDebounce(filters, 400);
  const { data, loading, error, reload } = useFetch(fetchLaunches, debouncedFilters);

  const launches = data?.launches ?? [];
  const total = data?.total ?? 0;
  const kpis = useMemo(() => computeLiveKpis(launches, total), [launches, total]);

  const ready = !loading && !error && data !== null;
  const pending = (value) => (ready ? value : '…');

  return (
    <>
      <Card className="kpi-grid" aria-label="Ключові показники">
        <KpiCard
          title="Найближчий запуск"
          value={pending(kpis.nearest ? formatDate(kpis.nearest.netTs) : 'Немає')}
          change={ready && kpis.daysUntil !== null ? `через ${kpis.daysUntil} дн.` : '—'}
          trend="neutral"
          description={ready ? kpis.nearest?.name ?? 'У вибірці немає майбутніх запусків' : 'Очікуємо дані'}
        />
        <KpiCard
          title="Проведено у поточному році"
          value={pending(String(kpis.launchedThisYear))}
          change="за вибіркою"
          trend="neutral"
          description="Рахується з записів, що відповідають фільтрам"
        />
        <KpiCard
          title="Записів за фільтром"
          value={pending(String(total))}
          change="всього в API"
          trend="neutral"
          description="Скільки записів API знайшов для поточних фільтрів"
        />
      </Card>

      <LaunchFilters />
      {ready && <AgencyChart launches={launches} />}

      <LaunchesSection
        loading={loading}
        error={error}
        launches={launches}
        onRetry={reload}
      />
    </>
  );
}