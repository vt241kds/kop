import { Link, useParams } from 'react-router'
import Widget from '../components/Widget.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import EarthquakeDetails from '../components/EarthquakeDetails.jsx'
import { useEarthquakeDetails } from '../hooks/useEarthquakeDetails.js'
import { ROUTES } from '../constants/routes.js'

export default function EarthquakeDetailsPage() {
  const { id } = useParams()
  const { details, loading, error } = useEarthquakeDetails(id)

  function renderContent() {
    if (loading) return <StatusMessage type="loading">Завантаження...</StatusMessage>
    if (error || !details) {
      return <StatusMessage type="error">Подію «{id}» не знайдено або сервер недоступний</StatusMessage>
    }
    return <EarthquakeDetails details={details} />
  }

  return (
    <>
      <Link to={ROUTES.home} className="back-link">← Назад до дашборду</Link>
      <Widget title={details?.title ?? 'Деталі події'}>{renderContent()}</Widget>
    </>
  )
}
