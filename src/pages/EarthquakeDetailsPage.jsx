import { Link, useParams } from 'react-router'
import { Button, Card, Stack, StatusMessage } from '../design-system'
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
      <Stack gap="md">
        <Stack direction="row">
          <FavoriteButton id={details.id} withLabel />
        </Stack>
        <EarthquakeDetails details={details} />
      </Stack>
    )
  }

  return (
    <Stack gap="md">
      <Stack direction="row">
        <Button as={Link} to={ROUTES.home} variant="ghost">← Назад до дашборду</Button>
      </Stack>
      <Card title={details?.title ?? 'Деталі події'}>{renderContent()}</Card>
    </Stack>
  )
}
