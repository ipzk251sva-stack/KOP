const LIST_URL = 'https://ll.thespacedevs.com/2.2.0/launch/';
const DETAIL_URL = 'https://ll.thespacedevs.com/2.2.0/launch';

function httpError(status) {
  return new Error(
    status === 429
      ? 'перевищено ліміт запитів до API (429), спробуйте пізніше'
      : `помилка HTTP ${status}`,
  );
}

export function buildLaunchQuery({ search = '', status = 'all', limit = 20 } = {}) {
  const params = new URLSearchParams({ limit: String(limit), ordering: '-net' });
  const term = search.trim();
  if (term) params.set('search', term);
  if (status !== 'all') params.set('status__ids', status);
  return params.toString();
}

export function normalizeLaunch(raw) {
  return {
    id: raw.id,
    name: raw.name ?? 'Без назви',
    netTs: raw.net ? Date.parse(raw.net) : Number.NaN,
    status: raw.status?.name ?? 'Невідомо',
    rocket: raw.rocket?.configuration?.full_name ?? '—',
    provider: raw.launch_service_provider?.name ?? '—',
    pad: raw.pad?.name ?? '—',
  };
}

// Поля для сторінки деталей (перевірте назви в документації LL2 2.2.0).
export function normalizeLaunchDetail(raw) {
  const image =
    typeof raw.image === 'string' ? raw.image : raw.image?.image_url ?? null;

  return {
    id: raw.id,
    name: raw.name ?? 'Без назви',
    status: raw.status?.name ?? 'Невідомо',
    netTs: raw.net ? Date.parse(raw.net) : Number.NaN,
    windowStartTs: raw.window_start ? Date.parse(raw.window_start) : Number.NaN,
    windowEndTs: raw.window_end ? Date.parse(raw.window_end) : Number.NaN,
    description: raw.mission?.description ?? 'Опис місії відсутній',
    missionType: raw.mission?.type ?? '—',
    orbit: raw.mission?.orbit?.name ?? '—',
    rocket: raw.rocket?.configuration?.full_name ?? '—',
    rocketFamily: raw.rocket?.configuration?.family ?? '—',
    provider: raw.launch_service_provider?.name ?? '—',
    providerType: raw.launch_service_provider?.type ?? '—',
    pad: raw.pad?.name ?? '—',
    location: raw.pad?.location?.name ?? '—',
    countryCode: raw.pad?.location?.country_code ?? '—',
    image,
  };
}

export async function fetchLaunches(filters, signal) {
  const response = await fetch(`${LIST_URL}?${buildLaunchQuery(filters)}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw httpError(response.status);
  const json = await response.json();
  return {
    launches: json.results.map(normalizeLaunch),
    total: json.count,
  };
}

// Повертає null, якщо запуску з таким id немає (HTTP 404).
export async function fetchLaunchDetail({ id }, signal) {
  const response = await fetch(`${DETAIL_URL}/${encodeURIComponent(id)}/`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw httpError(response.status);
  return normalizeLaunchDetail(await response.json());
}