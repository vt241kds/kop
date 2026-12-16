import { useState } from 'react'
import { sortBy } from '../utils/sortBy.js'

export function useSort(items, initialKey, initialDirection = 'desc') {
  const [sortKey, setSortKey] = useState(initialKey)
  const [direction, setDirection] = useState(initialDirection)

  const sortedItems = sortBy(items, sortKey, direction)

  function toggleSort(key) {
    if (key === sortKey) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setDirection('asc')
    }
  }

  return { sortedItems, sortKey, direction, toggleSort }
}
