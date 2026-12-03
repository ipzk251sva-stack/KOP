import Favorite from '../components/Favorite.jsx';
import { Link, useParams } from 'react-router';
import useFetch from '../hooks/useFetch.js';
import { fetchLaunchDetail } from '../api/launchLibrary.js';
import { formatDate } from '../utils/format.js';

function Field({ label, value }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </>
  );
}

export default function LaunchDetailPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useFetch(fetchLaunchDetail, { id });

  let content;

  if (loading) {
    content = (
      <div className="state state-loading" role="status">
        <span className="spinner" aria-hidden="true" />
        Завантаження деталей…
      </div>
    );
  } else if (error) {
    content = (
      <div className="state state-error" role="alert">
        <p>Не вдалося завантажити деталі: {error}</p>
        <button type="button" onClick={reload}>Повторити</button>
      </div>
    );
  } else if (data === null) {
    content = (
      <section className="widget">
        <h2>Запуск не знайдено</h2>
        <p className="widget-description">
          Запуску з id «{id}» немає в Launch Library 2. Перевірте посилання або поверніться до списку.
        </p>
      </section>
    );
  } else {
    content = (
      <section className="widget launch-detail" aria-labelledby="launch-title">
        <h2 id="launch-title">{data.name}</h2>
        <Favorite id={id} />
        <p className="widget-description">{data.description}</p>
        {data.image && <img className="detail-image" src={data.image} alt={data.name} />}
        <dl className="detail-list">
          <Field label="Статус" value={data.status} />
          <Field label="Старт (UTC)" value={formatDate(data.netTs)} />
          <Field label="Вікно старту з" value={formatDate(data.windowStartTs)} />
          <Field label="Вікно старту до" value={formatDate(data.windowEndTs)} />
          <Field label="Тип місії" value={data.missionType} />
          <Field label="Орбіта" value={data.orbit} />
          <Field label="Ракета" value={data.rocket} />
          <Field label="Родина ракети" value={data.rocketFamily} />
          <Field label="Провайдер" value={data.provider} />
          <Field label="Тип провайдера" value={data.providerType} />
          <Field label="Майданчик" value={data.pad} />
          <Field label="Локація" value={data.location} />
          <Field label="Код країни" value={data.countryCode} />
        </dl>
      </section>
    );
  }

  return (
    <>
      <Link to="/" className="text-button back-link">← Назад до списку</Link>
      {content}
    </>
  );
}