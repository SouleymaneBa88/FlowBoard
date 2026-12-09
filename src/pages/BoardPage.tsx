import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

const COLUMNS = [
  { title: 'À faire', dot: 'bg-danger' },
  { title: 'En cours', dot: 'bg-warning' },
  { title: 'Terminé', dot: 'bg-success' },
]

/** Un tableau Kanban (colonnes et cartes réelles aux ateliers 04 et 05). */
export function BoardPage() {
  // Lit le segment dynamique de l'URL : /boards/:boardId
  const { boardId } = useParams()

  return (
    <>
      <title>{`${boardId} · FlowBoard`}</title>
      <div className="space-y-6">
        <header className="space-y-2">
          <Link to="/boards" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-text">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Tous les tableaux
          </Link>
          <h1 className="text-2xl font-semibold">{boardId}</h1>
        </header>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {COLUMNS.map((column) => (
            <section
              key={column.title}
              aria-label={column.title}
              className="flex w-72 shrink-0 flex-col gap-2 rounded-lg bg-surface-muted p-3"
            >
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <span className={`size-2 rounded-full ${column.dot}`} aria-hidden="true" />
                {column.title}
              </h2>
              <p className="rounded-md border border-dashed border-border p-4 text-center text-sm text-text-muted">
                Aucune carte pour l'instant
              </p>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
