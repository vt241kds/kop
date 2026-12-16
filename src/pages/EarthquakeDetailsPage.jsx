import { Link, useParams } from 'react-router'
import Widget from '../components/Widget.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import EarthquakeDetails from '../components/EarthquakeDetails.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import { useEarthquakeDetails } from '../hooks/useEarthquakeDetails.js'
import { ROUTES } from '../constants/routes.js'

export default function EarthquakeDetailsPage() {
  const { id } = useParams()
  const { details, loading, error, notFound } = useEarthquakeDetails(id)

  function renderContent() {
    if (loading) return <StatusMessage type="loading">Завантаження...</StatusMessage>
    if (notFound) return <StatusMessage type="error">Подію «{id}» не знайдено</StatusMessage>
    if (error || !details) return <StatusMessage type="error">Не вдалося завантажити дані: {error}</StatusMessage>
    return (
      <>
        <FavoriteButton id={details.id} withLabel />
        <EarthquakeDetails details={details} />
      </>
    )
  }

  return (
    <>
      <Link to={ROUTES.home} className="back-link">← Назад до дашборду</Link>
      <Widget title={details?.title ?? 'Деталі події'}>{renderContent()}</Widget>
    </>
  )
}
