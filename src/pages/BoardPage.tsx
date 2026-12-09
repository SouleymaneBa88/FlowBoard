import { ChevronRight, Inbox } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageHeader } from '@/components/layout/PageHeader'
import { MemberStack } from '@/features/boards/BoardMeta'
import { findMockBoard } from '@/features/boards/mockBoards'
import { cn } from '@/lib/cn'

const COLUMNS = [
  { title: 'À faire', dot: 'bg-danger' },
  { title: 'En cours', dot: 'bg-warning' },
  { title: 'Terminé', dot: 'bg-success' },
]

/** Un tableau Kanban (colonnes et cartes réelles aux ateliers 04 et 05). */
export function BoardPage() {
  // Lit le segment dynamique de l'URL : /boards/:boardId
  const { boardId } = useParams()
  const board = findMockBoard(boardId)
  const title = board?.title ?? boardId ?? 'Tableau'

  return (
    <>
      <title>{`${title} · FlowBoard`}</title>
      <div className="space-y-8">
        <PageHeader
          eyebrow={
            <nav aria-label="Fil d'Ariane">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link to="/boards" className="transition-colors hover:text-text">
                    Tableaux
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3" />
                </li>
                <li aria-current="page" className="truncate text-text">
                  {title}
                </li>
              </ol>
            </nav>
          }
          title={title}
          description={board?.description}
          actions={board && <MemberStack members={board.members} />}
        />

        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
          {COLUMNS.map((column) => (
            <section
              key={column.title}
              aria-label={column.title}
              className="flex w-80 shrink-0 snap-start flex-col gap-3 rounded-xl border border-border bg-surface-muted/70 p-3"
            >
              <h2 className="flex items-center justify-between px-1 pt-1 text-sm font-medium">
                <span className="flex items-center gap-2">
                  <span className={cn('size-2 rounded-full', column.dot)} aria-hidden="true" />
                  {column.title}
                </span>
                <span className="rounded-full bg-surface px-2 py-0.5 text-xs text-text-muted">
                  0<span className="sr-only"> carte</span>
                </span>
              </h2>
              <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border-strong px-4 py-10 text-center">
                <Inbox className="size-5 text-text-muted" aria-hidden="true" />
                <p className="text-sm text-text-muted">Aucune carte pour l'instant</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
