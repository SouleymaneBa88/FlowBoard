import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'
import { ThemeProvider } from '@/app/ThemeProvider'
// Poppins auto-hébergée : uniquement les 2 graisses autorisées par le design system.
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@/styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
