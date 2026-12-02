const API_URL =
  'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'

function normalizeFeature(feature) {
  const [longitude, latitude, depthKm] = feature.geometry.coordinates
  const { mag, place, time } = feature.properties

  return {
    id: feature.id,
    place,
    magnitude: mag,
    depthKm,
    time,
    latitude,
    longitude,
  }
}

export async function fetchEarthquakes() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`)
  }

  const data = await response.json()
  return data.features.map(normalizeFeature)
}
