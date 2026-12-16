import { useEffect, useState } from 'react'

export function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null, status: null })

  useEffect(() => {
    const controller = new AbortController()

    setState((prev) => ({ ...prev, loading: true, error: null, status: null }))

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          const httpError = new Error(`Помилка сервера: ${response.status}`)
          httpError.status = response.status
          throw httpError
        }
        return response.json()
      })
      .then((data) => setState({ data, loading: false, error: null, status: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return 
        setState({ data: null, loading: false, error: err.message, status: err.status ?? null })
      })

    return () => controller.abort() 
  }, [url])

  return state
}
