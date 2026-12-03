import { useDashboard } from '../store.js';
export function useFilters() {
  const filters = useDashboard(s => s.filters);
  const updateFilter = useDashboard(s => s.updateFilter);
  const resetFilters = useDashboard(s => s.resetFilters);
  return { filters, updateFilter, resetFilters };
}
