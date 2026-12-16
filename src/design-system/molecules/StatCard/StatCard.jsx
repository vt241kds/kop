import './StatCard.css'
import Card from '../Card/Card.jsx'

// KPI-картка: показник із підписом. Побудована з Card.
export default function StatCard({ title, value, caption }) {
  return (
    <Card>
      <p className="ds-stat__title">{title}</p>
      <p className="ds-stat__value">{value}</p>
      {caption && <p className="ds-stat__caption">{caption}</p>}
    </Card>
  )
}
