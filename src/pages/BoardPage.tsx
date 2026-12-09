import { ChevronRight, Inbox } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { PageHeader } from '@/components/layout/PageHeader'
import { MemberStack } from '@/features/boards/BoardMeta'
import { findMockBoard } from '@/features/boards/mockBoards'
import { cn } from '@/lib/cn'

/** Un tableau Kanban : colonnes réelles (les cartes arrivent à l'atelier 05). */
export function BoardPage() {
  const { boardId = '' } = useParams()
  const { data: board, isPending, isError, refetch } = useBoard(boardId)

  return (
    <>
      <title>{board ? `${board.title} · FlowBoard` : 'Tableau · FlowBoard'}</title>
      <div className="space-y-6">
        <Link to="/boards" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-text">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Tous les tableaux
        </Link>

        {isPending && (
          <div role="status" aria-label="Chargement du tableau" className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="flex gap-4">
              {Array.from({ length: 3 }, (_, i) => (
                <Skeleton key={i} className="h-48 w-72 shrink-0 rounded-lg" />
              ))}
            </div>
          </div>
        )}

        {isError && (
          <div role="alert" className="flex flex-col items-start gap-3 rounded-lg border border-danger p-4">
            <p className="text-danger-text">Impossible de charger ce tableau.</p>
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Réessayer
            </Button>
          </div>
        )}

        {!isPending && !isError && !board && (
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">Tableau introuvable</h1>
            <p className="text-text-muted">Il a peut-être été supprimé, ou il ne t'appartient pas.</p>
          </div>
        )}

        {board && (
          <>
            <h1 className="text-2xl font-semibold">{board.title}</h1>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {board.columns.map((column) => (
                <section
                  key={column.id}
                  aria-label={column.title}
                  className="flex w-72 shrink-0 flex-col gap-2 rounded-lg bg-surface-muted p-3"
                >
                  <h2 className="text-sm font-semibold">{column.title}</h2>
                  <p className="rounded-md border border-dashed border-border p-4 text-center text-sm text-text-muted">
                    Aucune carte pour l'instant
                  </p>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
