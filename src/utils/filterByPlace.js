export function filterByPlace(items, query) {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return items

  return items.filter((item) => item.place.toLowerCase().includes(normalizedQuery))
}
