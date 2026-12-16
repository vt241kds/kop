import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { FiltersProvider } from './context/FiltersContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FiltersProvider>
          <App />
        </FiltersProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
