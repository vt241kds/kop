import { useMemo } from 'react'
import { useFetch } from './useFetch.js'
import { buildEarthquakesUrl, normalizeEarthquakes } from '../api/earthquakeApi.js'
import { filterByPlace } from '../utils/filterByPlace.js'

export function useEarthquakes(filters) {
  const { search, ...queryParams } = filters

  const { data, loading, error } = useFetch(buildEarthquakesUrl(queryParams))

  const earthquakes = useMemo(
    () => filterByPlace(data ? normalizeEarthquakes(data) : [], search),
    [data, search],
  )

  return { earthquakes, loading, error }
}
