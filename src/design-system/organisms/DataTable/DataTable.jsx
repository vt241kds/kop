import './DataTable.css'
import Button from '../../atoms/Button/Button.jsx'

const SORT_ARROWS = { asc: '▲', desc: '▼' }

/**
 * Універсальна таблиця. Колонки описуються конфігом:
 * { key, header, sortable?, render?(row) }.
 * Сортування керується ззовні (sortKey, direction, onSort).
 */
export default function DataTable({ columns, rows, getRowKey, sortKey, direction, onSort, onRowClick }) {
  return (
    <div className="ds-table-wrap">
      <table className="ds-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                aria-sort={column.key === sortKey ? (direction === 'asc' ? 'ascending' : 'descending') : undefined}
              >
                {column.sortable ? (
                  <Button variant="ghost" size="sm" className="ds-table__sort" onClick={() => onSort(column.key)}>
                    {column.header} {column.key === sortKey ? SORT_ARROWS[direction] : ''}
                  </Button>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={getRowKey(row)}
              className={onRowClick ? 'ds-table__row--clickable' : undefined}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
