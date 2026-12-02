import SortableHeader from './SortableHeader.jsx'
import { formatDepth, formatTime } from '../utils/formatters.js'

const COLUMNS = [
  { key: 'place', label: 'Місце' },
  { key: 'magnitude', label: 'Магнітуда' },
  { key: 'depthKm', label: 'Глибина' },
  { key: 'time', label: 'Час' },
]

export default function EarthquakeTable({ rows, unit, sortKey, direction, onSort }) {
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
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.place}</td>
            <td>{row.magnitude?.toFixed(1) ?? '—'}</td>
            <td>{formatDepth(row.depthKm, unit)}</td>
            <td>{formatTime(row.time)}</td>
            <td>
              {row.latitude.toFixed(2)}, {row.longitude.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
