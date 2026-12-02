import { useEffect, useState } from 'react'
import { fetchEarthquakes } from '../api/earthquakeApi.js'

export function useEarthquakes() {
  const [earthquakes, setEarthquakes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isIgnored = false 

    fetchEarthquakes()
      .then((data) => {
        if (!isIgnored) setEarthquakes(data)
      })
      .catch((err) => {
        if (!isIgnored) setError(err.message)
      })
      .finally(() => {
        if (!isIgnored) setIsLoading(false)
      })

    return () => {
      isIgnored = true
    }
  }, [])

  return { earthquakes, isLoading, error }
}
