import { Badge, Button, DescriptionList, Stack } from '../design-system'
import { formatDepth, formatTime } from '../utils/formatters.js'

export default function EarthquakeDetails({ details }) {
  const items = [
    { label: 'Регіон', value: details.place },
    { label: 'Магнітуда', value: `${details.magnitude?.toFixed(1) ?? '—'} (${details.magnitudeType ?? '—'})` },
    { label: 'Глибина', value: formatDepth(details.depthKm, 'km') },
    { label: 'Координати', value: `${details.latitude.toFixed(4)}, ${details.longitude.toFixed(4)}` },
    { label: 'Час події', value: formatTime(details.time) },
    { label: 'Оновлено', value: formatTime(details.updated) },
    { label: 'Статус', value: <Badge tone="info">{details.status ?? '—'}</Badge> },
    { label: 'Цунамі', value: <Badge tone={details.tsunami ? 'danger' : 'success'}>{details.tsunami ? 'Так' : 'Ні'}</Badge> },
    { label: 'Відчули люди', value: details.felt ?? '—' },
    { label: 'Рівень сповіщення', value: details.alert ?? '—' },
    { label: 'Значущість', value: details.significance ?? '—' },
  ]

  return (
    <Stack gap="md">
      <DescriptionList items={items} />
      <Stack direction="row">
        <Button as="a" variant="ghost" href={details.usgsUrl} target="_blank" rel="noreferrer">
          Сторінка події на USGS
        </Button>
      </Stack>
    </Stack>
  )
}
