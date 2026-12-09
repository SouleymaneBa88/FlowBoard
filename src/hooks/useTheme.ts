import { useContext } from 'react'
import { ThemeContext, type ThemeContextValue } from './theme-context'

/**
 * Accède au thème de l'application (doit être utilisé sous un `ThemeProvider`).
 *
 * @example
 * const { theme, toggleTheme } = useTheme()
 * <Button onClick={toggleTheme}>{theme === 'dark' ? 'Clair' : 'Sombre'}</Button>
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme doit être utilisé dans un <ThemeProvider>.')
  return context
}
