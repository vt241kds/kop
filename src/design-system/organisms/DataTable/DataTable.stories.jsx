import { useState } from 'react'
import DataTable from './DataTable.jsx'
import Badge from '../../atoms/Badge/Badge.jsx'

const ROWS = [
  { id: 1, name: 'Альфа', score: 42, status: 'ok' },
  { id: 2, name: 'Бета', score: 17, status: 'warn' },
  { id: 3, name: 'Гамма', score: 91, status: 'ok' },
]

const COLUMNS = [
  { key: 'name', header: 'Назва', sortable: true },
  { key: 'score', header: 'Бали', sortable: true },
  {
    key: 'status',
    header: 'Статус',
    render: (row) => <Badge tone={row.status === 'ok' ? 'success' : 'warning'}>{row.status}</Badge>,
  },
]

export default {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: { columns: COLUMNS, rows: ROWS, getRowKey: (row) => row.id },
}

export const Static = {}

export const Sortable = {
  render: (args) => {
    const [sort, setSort] = useState({ key: 'score', direction: 'desc' })
    const sign = sort.direction === 'asc' ? 1 : -1
    const rows = [...ROWS].sort((a, b) =>
      typeof a[sort.key] === 'string' ? a[sort.key].localeCompare(b[sort.key]) * sign : (a[sort.key] - b[sort.key]) * sign,
    )
    const handleSort = (key) =>
      setSort((prev) => ({ key, direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' }))

    return <DataTable {...args} rows={rows} sortKey={sort.key} direction={sort.direction} onSort={handleSort} />
  },
}

export const ClickableRows = {
  args: { onRowClick: (row) => alert(`Клік по рядку: ${row.name}`) },
}
