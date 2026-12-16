const BUCKETS = [
  { label: '< 1', max: 1 },
  { label: '1–2', max: 2 },
  { label: '2–3', max: 3 },
  { label: '3–4', max: 4 },
  { label: '4–5', max: 5 },
  { label: '5–6', max: 6 },
  { label: '6+', max: Infinity },
]

export function groupByMagnitude(earthquakes) {
  const withMagnitude = earthquakes.filter((eq) => eq.magnitude != null)

  return BUCKETS.map((bucket, index) => {
    const min = index === 0 ? -Infinity : BUCKETS[index - 1].max
    const count = withMagnitude.filter((eq) => eq.magnitude >= min && eq.magnitude < bucket.max).length
    return { range: bucket.label, count }
  })
}
