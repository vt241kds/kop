import { Link, NavLink, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle.jsx'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectFavoritesCount } from '../store/selectors.js'
import { ROUTES } from '../constants/routes.js'

export default function Layout() {
  const favoritesCount = useDashboardStore(selectFavoritesCount)

  return (
    <>
      <header className="header">
        <Link to={ROUTES.home} className="header__brand">Землетруси</Link>
        <nav>
          <NavLink to={ROUTES.home} end>Дашборд</NavLink>
        </nav>
        <span className="header__favorites">★ Обране: {favoritesCount}</span>
        <ThemeToggle />
      </header>

      <main className="page">
        <Outlet />
      </main>
    </>
  )
}
