import { useState } from 'react'
import Widget from '../components/Widget.jsx'
import KpiCard from '../components/KpiCard.jsx'
import Counter from '../components/Counter.jsx'
import UnitToggle from '../components/UnitToggle.jsx'
import FiltersForm from '../components/FiltersForm.jsx'
import EarthquakesWidget from '../components/EarthquakesWidget.jsx'
import { useFilters } from '../context/FiltersContext.jsx'
import { useEarthquakes } from '../hooks/useEarthquakes.js'
import { calculateKpis } from '../utils/calculateKpis.js'

export default function DashboardPage() {
  const { debouncedFilters } = useFilters()
  const { earthquakes, loading, error } = useEarthquakes(debouncedFilters)
  const [unit, setUnit] = useState('km')

  const kpis = calculateKpis(earthquakes)

  return (
    <>
      <h1>Землетруси — дашборд</h1>

      <Widget title="Фільтри">
        <FiltersForm />
      </Widget>

      <div className="kpi-grid">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.id} title={kpi.title} value={kpi.value} caption={kpi.caption} />
        ))}
      </div>

      <div className="widgets">
        <Widget title="Поріг магнітуди для сповіщень">
          <Counter initialValue={4} step={1} />
        </Widget>

        <Widget title="Одиниці виміру">
          <UnitToggle unit={unit} onChange={setUnit} />
        </Widget>

        <EarthquakesWidget earthquakes={earthquakes} loading={loading} error={error} unit={unit} />
      </div>
    </>
  )
}
