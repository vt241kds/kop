import { useEffect, useState } from 'react'

export function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()

    setState((prev) => ({ ...prev, loading: true, error: null }))

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Помилка сервера: ${response.status}`)
        return response.json()
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return 
        setState({ data: null, loading: false, error: err.message })
      })

    return () => controller.abort() 
  }, [url])

  return state
}
