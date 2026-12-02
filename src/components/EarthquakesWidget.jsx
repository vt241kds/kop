import Widget from './Widget.jsx'
import StatusMessage from './StatusMessage.jsx'
import EarthquakeTable from './EarthquakeTable.jsx'
import { useSort } from '../hooks/useSort.js'

export default function EarthquakesWidget({ earthquakes, loading, error, unit }) {
  const { sortedItems, sortKey, direction, toggleSort } = useSort(earthquakes, 'time')

  function renderContent() {
    if (loading) return <StatusMessage type="loading">Завантаження...</StatusMessage>
    if (error) return <StatusMessage type="error">Не вдалося завантажити дані: {error}</StatusMessage>
    if (earthquakes.length === 0) return <StatusMessage type="empty">За цими фільтрами подій не знайдено</StatusMessage>

    return (
      <EarthquakeTable
        rows={sortedItems}
        unit={unit}
        sortKey={sortKey}
        direction={direction}
        onSort={toggleSort}
      />
    )
  }

  return <Widget title="Останні події">{renderContent()}</Widget>
}
