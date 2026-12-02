export function calculateKpis(earthquakes) {
  const count = earthquakes.length
  const magnitudes = earthquakes.map((eq) => eq.magnitude ?? 0)
  const maxMagnitude = count ? Math.max(...magnitudes) : 0
  const avgDepth = count
    ? earthquakes.reduce((sum, eq) => sum + eq.depthKm, 0) / count
    : 0

  return [
    { id: 'count', title: 'Кількість подій', value: String(count), caption: 'за поточною вибіркою' },
    { id: 'maxMagnitude', title: 'Макс. магнітуда', value: `M ${maxMagnitude.toFixed(1)}`, caption: 'найсильніша подія' },
    { id: 'avgDepth', title: 'Середня глибина', value: `${avgDepth.toFixed(1)} км`, caption: 'по всіх подіях' },
  ]
}
