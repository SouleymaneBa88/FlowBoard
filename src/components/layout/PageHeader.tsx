import type { ReactNode } from 'react'

export interface PageHeaderProps {
  /** Petit texte au-dessus du titre (contexte, date, fil d'Ariane). */
  eyebrow?: ReactNode
  /** Titre de la page, rendu en `<h1>`. */
  title: ReactNode
  /** Phrase d'explication sous le titre. */
  description?: ReactNode
  /** Actions à droite (boutons, liens). */
  actions?: ReactNode
}

/** En-tête commun à toutes les pages privées : même hiérarchie, même rythme partout. */
export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-2">
        {eyebrow && <div className="text-xs font-medium tracking-[0.18em] text-text-muted uppercase">{eyebrow}</div>}
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
        {description && <p className="max-w-xl text-text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  )
}
