import { useMemo } from 'react'
import { useFetch } from './useFetch.js'
import { buildEarthquakeDetailsUrl, normalizeEarthquakeDetails } from '../api/earthquakeApi.js'

const NOT_FOUND_STATUSES = [400, 404] 

export function useEarthquakeDetails(id) {
  const { data, loading, error, status } = useFetch(buildEarthquakeDetailsUrl(id))

  const details = useMemo(() => (data ? normalizeEarthquakeDetails(data) : null), [data])
  const notFound = NOT_FOUND_STATUSES.includes(status)

  return { details, loading, error, notFound }
}
