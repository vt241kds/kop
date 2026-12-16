import { Button } from '../design-system'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectTheme, selectToggleTheme } from '../store/selectors.js'

export default function ThemeToggle() {
  const theme = useDashboardStore(selectTheme)
  const toggleTheme = useDashboardStore(selectToggleTheme)

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme}>
      Тема: {theme === 'light' ? 'світла' : 'темна'}
    </Button>
  )
}
