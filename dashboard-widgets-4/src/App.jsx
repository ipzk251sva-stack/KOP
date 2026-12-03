import { Route, Routes } from 'react-router';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { FiltersProvider } from './context/FiltersContext.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LaunchDetailPage from './pages/LaunchDetailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <FiltersProvider>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="item/:id" element={<LaunchDetailPage />} />
            <Route path="launch/:id" element={<LaunchDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </FiltersProvider>
    </ThemeProvider>
  );
}