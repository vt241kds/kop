import { useDashboardStore } from '../store/dashboardStore.js'
import { selectTheme, selectToggleTheme } from '../store/selectors.js'

export default function ThemeToggle() {
  const theme = useDashboardStore(selectTheme)
  const toggleTheme = useDashboardStore(selectToggleTheme)

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      Тема: {theme === 'light' ? 'світла' : 'темна'}
    </button>
  )
}
