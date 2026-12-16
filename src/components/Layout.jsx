import { Link, NavLink, Outlet } from 'react-router'
import { AppHeader, Badge, Container } from '../design-system'
import ThemeToggle from './ThemeToggle.jsx'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectFavoritesCount } from '../store/selectors.js'
import { ROUTES } from '../constants/routes.js'

export default function Layout() {
  const favoritesCount = useDashboardStore(selectFavoritesCount)

  return (
    <>
      <AppHeader
        brand={<Link to={ROUTES.home}>Землетруси</Link>}
        nav={<NavLink to={ROUTES.home} end>Дашборд</NavLink>}
        actions={[
          <Badge key="favorites" tone="warning">★ Обране: {favoritesCount}</Badge>,
          <ThemeToggle key="theme" />,
        ]}
      />

      <Container>
        <Outlet />
      </Container>
    </>
  )
}
