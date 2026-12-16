import TextField from './fields/TextField.jsx'
import SelectField from './fields/SelectField.jsx'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectFilters, selectSetFilter, selectResetFilters } from '../store/selectors.js'
import { MAGNITUDE_OPTIONS, PERIOD_OPTIONS, LIMIT_OPTIONS } from '../constants/filters.js'

export default function FiltersForm() {
  const filters = useDashboardStore(selectFilters)
  const setFilter = useDashboardStore(selectSetFilter)
  const resetFilters = useDashboardStore(selectResetFilters)

  const handleChange = (name) => (event) => setFilter(name, event.target.value)

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <TextField label="Пошук за місцем" placeholder="напр. Japan" value={filters.search} onChange={handleChange('search')} />
      <SelectField label="Мін. магнітуда" options={MAGNITUDE_OPTIONS} value={filters.minMagnitude} onChange={handleChange('minMagnitude')} />
      <SelectField label="Період" options={PERIOD_OPTIONS} value={filters.period} onChange={handleChange('period')} />
      <SelectField label="Ліміт записів" options={LIMIT_OPTIONS} value={filters.limit} onChange={handleChange('limit')} />
      <button type="button" onClick={resetFilters}>Скинути фільтри</button>
    </form>
  )
}
