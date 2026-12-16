export default function KpiCard({ title, value, caption }) {
  return (
    <div className="kpi-card">
      <p className="kpi-card__title">{title}</p>
      <p className="kpi-card__value">{value}</p>
      <p className="kpi-card__caption">{caption}</p>
    </div>
  )
}
