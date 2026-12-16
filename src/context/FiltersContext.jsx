import { createContext, useContext } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useDebounce } from '../hooks/useDebounce.js'
import { DEFAULT_FILTERS, DEBOUNCE_DELAY_MS } from '../constants/filters.js'

const FiltersContext = createContext(null)

export function FiltersProvider({ children }) {
  const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS })
  const filters = useWatch({ control })
  const debouncedFilters = useDebounce(filters, DEBOUNCE_DELAY_MS)

  const value = {
    control, 
    debouncedFilters, 
    resetFilters: () => reset(DEFAULT_FILTERS),
  }

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
}

export function useFilters() {
  const context = useContext(FiltersContext)
  if (!context) throw new Error('useFilters потрібно викликати всередині FiltersProvider')
  return context
}
