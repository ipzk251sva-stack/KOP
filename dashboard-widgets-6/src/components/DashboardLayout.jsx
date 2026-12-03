import Button from '../ui/atoms/Button.jsx';
import Badge from '../ui/atoms/Badge.jsx';
import { Link, NavLink, Outlet } from 'react-router';
import { useTheme } from '../context/ThemeContext.jsx';

export default function DashboardLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app-shell ${theme === 'dark' ? 'app-shell--dark' : ''}`}>
      <header className="topbar">
        <Link className="brand" to="/">
          <Badge className="brand-mark" aria-hidden="true">L</Badge>
          Launch desk
        </Link>
        <nav className="topnav" aria-label="Головна навігація">
          <NavLink to="/" end>Дашборд</NavLink>
          <Button type="button" className="theme-chip" onClick={toggleTheme}>
            {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
          </Button>
        </nav>
      </header>
      <main id="main" className="dashboard">
        <Outlet />
        <footer className="page-footer">
          <Badge>Дані: Launch Library 2 (The Space Devs)</Badge>
          <Badge>Simple dashboard widgets</Badge>
        </footer>
      </main>
    </div>
  );
}