import { Link } from 'react-router'
import SortableHeader from './SortableHeader.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import { formatDepth, formatTime } from '../utils/formatters.js'
import { ROUTES } from '../constants/routes.js'

const COLUMNS = [
  { key: 'place', label: 'Місце' },
  { key: 'magnitude', label: 'Магнітуда' },
  { key: 'depthKm', label: 'Глибина' },
  { key: 'time', label: 'Час' },
]

export default function EarthquakeTable({ rows, unit, sortKey, direction, onSort, onRowSelect }) {
  return (
    <table className="table">
      <thead>
        <tr>
          {COLUMNS.map((column) => (
            <SortableHeader
              key={column.key}
              label={column.label}
              columnKey={column.key}
              sortKey={sortKey}
              direction={direction}
              onSort={onSort}
            />
          ))}
          <th>Координати</th>
          <th>Обране</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="table__row" onClick={() => onRowSelect(row.id)}>
            <td>
              {}
              <Link to={ROUTES.earthquake(row.id)} onClick={(e) => e.stopPropagation()}>
                {row.place}
              </Link>
            </td>
            <td>{row.magnitude?.toFixed(1) ?? '—'}</td>
            <td>{formatDepth(row.depthKm, unit)}</td>
            <td>{formatTime(row.time)}</td>
            <td>
              {row.latitude.toFixed(2)}, {row.longitude.toFixed(2)}
            </td>
            <td>
              <FavoriteButton id={row.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
