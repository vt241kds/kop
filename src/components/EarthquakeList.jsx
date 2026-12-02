import { useState } from 'react'

const KM_TO_MILES = 0.621371

function formatDepth(depthKm, unit) {
  return unit === 'km'
    ? `${depthKm} км`
    : `${(depthKm * KM_TO_MILES).toFixed(1)} миль`
}

export default function EarthquakeList({ items, categories, unit }) {
  const [category, setCategory] = useState('all')

  const visibleItems =
    category === 'all' ? items : items.filter((item) => item.category === category)

  return (
    <div>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <ul className="list">
        {visibleItems.map((item) => (
          <li key={item.id} className="list__item">
            <span>
              <strong>M {item.magnitude}</strong> — {item.place}
            </span>
            <span className="list__depth">{formatDepth(item.depthKm, unit)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
