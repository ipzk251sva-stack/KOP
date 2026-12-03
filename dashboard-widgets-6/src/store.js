import { create } from 'zustand';
import { DEFAULT_FILTERS } from './utils/launchFilters.js';

export const useDashboard = create((set) => ({
  filters: DEFAULT_FILTERS,
  updateFilter: (name, value) => set(s => ({ filters: { ...s.filters, [name]: value } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
  theme: 'light',
  toggleTheme: () => set(s => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
  favorites: [],
  toggleFavorite: id => set(s => ({ favorites: s.favorites.includes(id)
    ? s.favorites.filter(key => key !== id) : [...s.favorites, id] })),
  chart: 'bar',
  setChart: chart => set({ chart }),
}));
