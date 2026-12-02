import { useState } from 'react'
import Widget from './components/Widget.jsx'
import KpiCard from './components/KpiCard.jsx'
import Counter from './components/Counter.jsx'
import UnitToggle from './components/UnitToggle.jsx'
import EarthquakeList from './components/EarthquakeList.jsx'
import { KPIS } from './data/kpis.js'
import { EARTHQUAKES, CATEGORIES } from './data/earthquakes.js'

export default function App() {
  const [unit, setUnit] = useState('km')

  return (
    <main className="dashboard">
      <h1>Землетруси — дашборд</h1>

      <div className="kpi-grid">
        {KPIS.map((kpi) => (
          <KpiCard key={kpi.id} title={kpi.title} value={kpi.value} change={kpi.change} />
        ))}
      </div>

      <div className="widgets">
        <Widget title="Поріг магнітуди для сповіщень">
          <Counter initialValue={4} step={1} />
        </Widget>

        <Widget title="Одиниці виміру">
          <UnitToggle unit={unit} onChange={setUnit} />
        </Widget>

        <Widget title="Останні події">
          <EarthquakeList items={EARTHQUAKES} categories={CATEGORIES} unit={unit} />
        </Widget>
      </div>
    </main>
  )
}
