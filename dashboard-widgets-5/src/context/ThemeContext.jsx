import { useDashboard } from '../store.js';
export function useTheme() {
  const theme = useDashboard(s => s.theme);
  const toggleTheme = useDashboard(s => s.toggleTheme);
  return { theme, toggleTheme };
}
