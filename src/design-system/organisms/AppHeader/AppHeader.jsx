import './AppHeader.css'
import Stack from '../../atoms/Stack/Stack.jsx'

// Шапка застосунку. Слоти (brand, nav, actions) заповнює додаток; бібліотека не знає про роутер.
export default function AppHeader({ brand, nav, actions }) {
  return (
    <header className="ds-app-header">
      <div className="ds-app-header__brand">{brand}</div>
      <nav className="ds-app-header__nav">{nav}</nav>
      <Stack direction="row" gap="md" align="center">{actions}</Stack>
    </header>
  )
}
