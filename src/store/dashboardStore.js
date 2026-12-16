import { create } from 'zustand'
import { DEFAULT_FILTERS } from '../constants/filters.js'
import { DEFAULT_CHART_TYPE } from '../constants/chart.js'

export const useDashboardStore = create((set) => ({
  filters: DEFAULT_FILTERS,
  favoriteIds: [],
  theme: 'light',
  chartType: DEFAULT_CHART_TYPE,

  setFilter: (name, value) =>
    set((state) => ({ filters: { ...state.filters, [name]: value } })),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  toggleFavorite: (id) =>
    set((state) => ({
      favoriteIds: state.favoriteIds.includes(id)
        ? state.favoriteIds.filter((favoriteId) => favoriteId !== id)
        : [...state.favoriteIds, id],
    })),

  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

  setChartType: (chartType) => set({ chartType }),
}))
