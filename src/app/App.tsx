import { useState } from 'react'

/** Couleurs de marque à afficher : nom lisible + classe Tailwind générée par nos tokens. */
const BRAND_COLORS = [
  { name: 'Primary', className: 'bg-primary' },
  { name: 'Accent', className: 'bg-accent' },
  { name: 'Info', className: 'bg-info' },
  { name: 'Success', className: 'bg-success' },
  { name: 'Warning', className: 'bg-warning' },
  { name: 'Danger', className: 'bg-danger' },
]

/** Arrondis du design system, du plus petit au plus grand. */
const RADII = ['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl']

/**
 * Page de démonstration des design tokens (atelier 01, tâche 1.1).
 * Provisoire : sera remplacée par le routeur à l'atelier 02.
 */
export function App() {
  const [isDark, setIsDark] = useState(false)

  /**
   * Bascule le thème. On modifie la classe de <html> directement dans le
   * gestionnaire de clic : pas besoin de useEffect pour réagir à un clic.
   */
  function toggleTheme() {
    const next = !isDark
    document.documentElement.classList.toggle('dark', next)
    setIsDark(next)
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 p-4 sm:p-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">FlowBoard</h1>
          <p className="text-text-muted">Design tokens · atelier 01</p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-md bg-primary-hover px-4 py-2 font-semibold text-on-primary"
        >
          {isDark ? '☀️ Mode clair' : '🌙 Mode sombre'}
        </button>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Palette de marque</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {BRAND_COLORS.map((color) => (
            <li key={color.name} className="rounded-lg bg-surface p-2 shadow-card">
              <div className={`h-16 rounded-md ${color.className}`} />
              <p className="mt-2 text-sm font-semibold">{color.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Surfaces et texte</h2>
        <div className="rounded-xl border border-border bg-surface-muted p-4">
          <div className="max-w-xs rounded-lg bg-surface p-4 shadow-card">
            <div className="h-2 w-12 rounded-sm bg-primary" />
            <p className="mt-2 font-semibold">Carte Kanban</p>
            <p className="text-sm text-text-muted">Texte secondaire</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Arrondis</h2>
        <div className="flex flex-wrap gap-4">
          {RADII.map((radius) => (
            <div
              key={radius}
              className={`flex h-20 w-20 items-center justify-center border-2 border-primary bg-surface text-xs ${radius}`}
            >
              {radius}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
