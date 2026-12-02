const BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'
const MS_IN_DAY = 24 * 60 * 60 * 1000

export function buildEarthquakesUrl({ minMagnitude, period, limit }) {
  const startDate = new Date(Date.now() - Number(period) * MS_IN_DAY)

  const params = new URLSearchParams({
    format: 'geojson',
    orderby: 'time',
    starttime: startDate.toISOString().slice(0, 10), 
    minmagnitude: minMagnitude,
    limit,
  })

  return `${BASE_URL}?${params}`
}

function normalizeFeature(feature) {
  const [longitude, latitude, depthKm] = feature.geometry.coordinates
  const { mag, place, time } = feature.properties

  return { id: feature.id, place, magnitude: mag, depthKm, time, latitude, longitude }
}

export function normalizeEarthquakes(geoJson) {
  return geoJson.features.map(normalizeFeature)
}
