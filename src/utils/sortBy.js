export function sortBy(items, key, direction) {
  const sign = direction === 'asc' ? 1 : -1

  return [...items].sort((a, b) => {
    const first = a[key]
    const second = b[key]

    if (typeof first === 'string') {
      return first.localeCompare(second) * sign
    }
    return (first - second) * sign
  })
}
