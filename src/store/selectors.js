export const selectFilters = (state) => state.filters
export const selectTheme = (state) => state.theme
export const selectChartType = (state) => state.chartType
export const selectFavoritesCount = (state) => state.favoriteIds.length
export const selectIsFavorite = (id) => (state) => state.favoriteIds.includes(id)

export const selectSetFilter = (state) => state.setFilter
export const selectResetFilters = (state) => state.resetFilters
export const selectToggleFavorite = (state) => state.toggleFavorite
export const selectToggleTheme = (state) => state.toggleTheme
export const selectSetChartType = (state) => state.setChartType
