import { useState } from 'react'
import { Card, Grid, Stack, StatCard } from '../design-system'
import Counter from '../components/Counter.jsx'
import UnitToggle from '../components/UnitToggle.jsx'
import FiltersForm from '../components/FiltersForm.jsx'
import ChartWidget from '../components/ChartWidget.jsx'
import EarthquakesWidget from '../components/EarthquakesWidget.jsx'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectFilters } from '../store/selectors.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useEarthquakes } from '../hooks/useEarthquakes.js'
import { calculateKpis } from '../utils/calculateKpis.js'
import { DEBOUNCE_DELAY_MS } from '../constants/filters.js'

export default function DashboardPage() {
  const filters = useDashboardStore(selectFilters)
  const debouncedFilters = useDebounce(filters, DEBOUNCE_DELAY_MS)

  const { earthquakes, loading, error } = useEarthquakes(debouncedFilters)
  const [unit, setUnit] = useState('km')

  const kpis = calculateKpis(earthquakes)

  return (
    <Stack gap="md">
      <h1>Землетруси — дашборд</h1>

      <Card title="Фільтри">
        <FiltersForm />
      </Card>

      <Grid min="sm">
        {kpis.map((kpi) => (
          <StatCard key={kpi.id} title={kpi.title} value={kpi.value} caption={kpi.caption} />
        ))}
      </Grid>

      <ChartWidget earthquakes={earthquakes} loading={loading} />

      <Card title="Поріг магнітуди для сповіщень">
        <Counter initialValue={4} step={1} />
      </Card>

      <Card title="Одиниці виміру">
        <UnitToggle unit={unit} onChange={setUnit} />
      </Card>

      <EarthquakesWidget earthquakes={earthquakes} loading={loading} error={error} unit={unit} />
    </Stack>
  )
}
