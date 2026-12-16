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

export function buildEarthquakeDetailsUrl(id) {
  const params = new URLSearchParams({ format: 'geojson', eventid: id })
  return `${BASE_URL}?${params}`
}

export function normalizeEarthquakeDetails(feature) {
  const [longitude, latitude, depthKm] = feature.geometry.coordinates
  const p = feature.properties

  return {
    id: feature.id,
    title: p.title,
    place: p.place,
    magnitude: p.mag,
    magnitudeType: p.magType,
    depthKm,
    latitude,
    longitude,
    time: p.time,
    updated: p.updated,
    felt: p.felt,
    tsunami: p.tsunami === 1,
    status: p.status,
    alert: p.alert,
    significance: p.sig,
    usgsUrl: p.url,
  }
}
