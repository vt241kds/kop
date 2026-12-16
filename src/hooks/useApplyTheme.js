import { useEffect } from 'react'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectTheme } from '../store/selectors.js'

export function useApplyTheme() {
  const theme = useDashboardStore(selectTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
}
