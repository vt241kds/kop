import { FilterBar } from '../design-system'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectFilters, selectSetFilter, selectResetFilters } from '../store/selectors.js'
import { FILTER_FIELDS } from '../constants/filters.js'

export default function FiltersForm() {
  const filters = useDashboardStore(selectFilters)
  const setFilter = useDashboardStore(selectSetFilter)
  const resetFilters = useDashboardStore(selectResetFilters)

  return (
    <FilterBar
      fields={FILTER_FIELDS}
      values={filters}
      onChange={setFilter}
      onReset={resetFilters}
      resetLabel="Скинути фільтри"
    />
  )
}
