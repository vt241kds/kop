export default function KpiCard({ title, value, change }) {
  const trend = change.startsWith('-') ? 'down' : 'up'

  return (
    <div className="kpi-card">
      <p className="kpi-card__title">{title}</p>
      <p className="kpi-card__value">{value}</p>
      <p className={`kpi-card__change kpi-card__change--${trend}`}>{change}</p>
    </div>
  )
}
