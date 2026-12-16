import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import EarthquakeDetailsPage from './pages/EarthquakeDetailsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { ROUTES } from './constants/routes.js'
import { useApplyTheme } from './hooks/useApplyTheme.js'

export default function App() {
  useApplyTheme()

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path={ROUTES.earthquakePattern} element={<EarthquakeDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
