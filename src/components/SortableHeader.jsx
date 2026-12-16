export default function SortableHeader({ label, columnKey, sortKey, direction, onSort }) {
  const isActive = columnKey === sortKey
  const arrow = isActive ? (direction === 'asc' ? ' ▲' : ' ▼') : ''

  return (
    <th className="sortable" onClick={() => onSort(columnKey)}>
      {label}
      {arrow}
    </th>
  )
}
