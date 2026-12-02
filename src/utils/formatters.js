const KM_TO_MILES = 0.621371

export function formatDepth(depthKm, unit) {
  return unit === 'km'
    ? `${depthKm.toFixed(1)} км`
    : `${(depthKm * KM_TO_MILES).toFixed(1)} миль`
}

export function formatTime(timestamp) {
  return new Date(timestamp).toLocaleString('uk-UA')
}
