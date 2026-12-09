import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'
import { ThemeProvider } from '@/app/ThemeProvider'
// Jost (police de la charte Souleymane BA), auto-hébergée : 2 graisses seulement.
import '@fontsource/jost/400.css'
import '@fontsource/jost/500.css'
import '@/styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
