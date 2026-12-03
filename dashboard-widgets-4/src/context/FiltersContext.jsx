import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_FILTERS } from '../utils/launchFilters.js';

const FiltersContext = createContext(null);

export function FiltersProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const updateFilter = useCallback((name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const value = useMemo(
    () => ({ filters, updateFilter, resetFilters }),
    [filters, updateFilter, resetFilters],
  );

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error('useFilters має використовуватися всередині FiltersProvider');
  return ctx;
}