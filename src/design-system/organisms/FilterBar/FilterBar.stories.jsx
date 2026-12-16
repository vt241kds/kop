import { useState } from 'react'
import FilterBar from './FilterBar.jsx'

const FIELDS = [
  { name: 'query', label: 'Пошук', type: 'text', placeholder: 'Введіть назву' },
  {
    name: 'category',
    label: 'Категорія',
    type: 'select',
    options: [
      { value: 'all', label: 'Усі' },
      { value: 'a', label: 'Категорія A' },
      { value: 'b', label: 'Категорія B' },
    ],
  },
]

const INITIAL = { query: '', category: 'all' }

export default {
  title: 'Organisms/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
}

export const Interactive = {
  render: () => {
    const [values, setValues] = useState(INITIAL)
    return (
      <FilterBar
        fields={FIELDS}
        values={values}
        onChange={(name, value) => setValues((prev) => ({ ...prev, [name]: value }))}
        onReset={() => setValues(INITIAL)}
      />
    )
  },
}
