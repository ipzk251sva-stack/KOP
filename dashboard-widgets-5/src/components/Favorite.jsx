import { useDashboard } from '../store.js';
export default function Favorite({ id }) {
  const selected = useDashboard(s => s.favorites.includes(id));
  const toggle = useDashboard(s => s.toggleFavorite);
  return <button type="button" aria-pressed={selected} onClick={() => toggle(id)}>{selected ? '★ В обраному' : '☆ До обраного'}</button>;
}
