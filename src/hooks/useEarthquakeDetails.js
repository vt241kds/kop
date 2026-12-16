import { useMemo } from 'react'
import { useFetch } from './useFetch.js'
import { buildEarthquakeDetailsUrl, normalizeEarthquakeDetails } from '../api/earthquakeApi.js'

export function useEarthquakeDetails(id) {
  const { data, loading, error } = useFetch(buildEarthquakeDetailsUrl(id))

  const details = useMemo(() => (data ? normalizeEarthquakeDetails(data) : null), [data])

  return { details, loading, error }
}
