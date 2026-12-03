import { Link, NavLink, Outlet } from 'react-router';
import { useTheme } from '../context/ThemeContext.jsx';

export default function DashboardLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app-shell ${theme === 'dark' ? 'app-shell--dark' : ''}`}>
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">L</span>
          Launch desk
        </Link>
        <nav className="topnav" aria-label="Головна навігація">
          <NavLink to="/" end>Дашборд</NavLink>
          <button type="button" className="theme-chip" onClick={toggleTheme}>
            {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
          </button>
        </nav>
      </header>
      <main id="main" className="dashboard">
        <Outlet />
        <footer className="page-footer">
          <span>Дані: Launch Library 2 (The Space Devs)</span>
          <span>Simple dashboard widgets</span>
        </footer>
      </main>
    </div>
  );
}