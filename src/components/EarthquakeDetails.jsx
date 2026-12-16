import { formatDepth, formatTime } from '../utils/formatters.js'

export default function EarthquakeDetails({ details }) {
  const rows = [
    ['Регіон', details.place],
    ['Магнітуда', `${details.magnitude?.toFixed(1) ?? '—'} (${details.magnitudeType ?? '—'})`],
    ['Глибина', formatDepth(details.depthKm, 'km')],
    ['Координати', `${details.latitude.toFixed(4)}, ${details.longitude.toFixed(4)}`],
    ['Час події', formatTime(details.time)],
    ['Оновлено', formatTime(details.updated)],
    ['Статус', details.status ?? '—'],
    ['Цунамі', details.tsunami ? 'Так' : 'Ні'],
    ['Відчули люди', details.felt ?? '—'],
    ['Рівень сповіщення', details.alert ?? '—'],
    ['Значущість', details.significance ?? '—'],
  ]

  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label} className="details__row">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <a href={details.usgsUrl} target="_blank" rel="noreferrer">Сторінка події на USGS</a>
    </dl>
  )
}
