import { createContext } from 'react'

/** Thèmes disponibles. */
export type Theme = 'light' | 'dark'

/** Valeur partagée par le ThemeProvider. */
export interface ThemeContextValue {
  /** Thème actif. */
  theme: Theme
  /** Définit un thème précis. */
  setTheme: (theme: Theme) => void
  /** Passe de clair à sombre et inversement. */
  toggleTheme: () => void
}

/** Clé de stockage du thème (également lue par le script de `index.html`). */
export const THEME_STORAGE_KEY = 'flowboard-theme'

/** Contexte du thème : `null` hors d'un ThemeProvider. */
export const ThemeContext = createContext<ThemeContextValue | null>(null)
