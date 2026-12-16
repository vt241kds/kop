import { Link, NavLink, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle.jsx'
import { ROUTES } from '../constants/routes.js'

export default function Layout() {
  return (
    <>
      <header className="header">
        <Link to={ROUTES.home} className="header__brand">Землетруси</Link>
        <nav>
          <NavLink to={ROUTES.home} end>Дашборд</NavLink>
        </nav>
        <ThemeToggle />
      </header>

      <main className="page">
        <Outlet />
      </main>
    </>
  )
}
