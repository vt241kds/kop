import { Link } from 'react-router'
import { DataTable } from '../design-system'
import FavoriteButton from './FavoriteButton.jsx'
import { formatDepth, formatTime } from '../utils/formatters.js'
import { ROUTES } from '../constants/routes.js'

export default function EarthquakeTable({ rows, unit, sortKey, direction, onSort, onRowSelect }) {
  const columns = [
    {
      key: 'place',
      header: 'Місце',
      sortable: true,
      render: (row) => (
        <Link to={ROUTES.earthquake(row.id)} onClick={(e) => e.stopPropagation()}>
          {row.place}
        </Link>
      ),
    },
    { key: 'magnitude', header: 'Магнітуда', sortable: true, render: (row) => row.magnitude?.toFixed(1) ?? '—' },
    { key: 'depthKm', header: 'Глибина', sortable: true, render: (row) => formatDepth(row.depthKm, unit) },
    { key: 'time', header: 'Час', sortable: true, render: (row) => formatTime(row.time) },
    { key: 'coordinates', header: 'Координати', render: (row) => `${row.latitude.toFixed(2)}, ${row.longitude.toFixed(2)}` },
    { key: 'favorite', header: 'Обране', render: (row) => <FavoriteButton id={row.id} /> },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      sortKey={sortKey}
      direction={direction}
      onSort={onSort}
      onRowClick={(row) => onRowSelect(row.id)}
    />
  )
}
