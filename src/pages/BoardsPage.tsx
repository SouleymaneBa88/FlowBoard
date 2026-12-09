import { Plus, SquareKanban } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { BoardCard, BoardCardSkeleton } from '@/features/boards/BoardCard'
import { BoardFormModal } from '@/features/boards/BoardFormModal'
import type { BoardWithCount } from '@/features/boards/api'
import { useBoards, useDeleteBoardWithUndo } from '@/features/boards/hooks'

/** Liste des tableaux : chargement (skeletons), vide, erreur, ou grille de cartes. */
export function BoardsPage() {
  const { data: boards, isPending, isError, refetch } = useBoards()
  const { deleteWithUndo } = useDeleteBoardWithUndo()
  const [modal, setModal] = useState<{ open: boolean; board?: BoardWithCount }>({ open: false })

  const openCreate = () => setModal({ open: true })

  return (
    <>
      <title>Tableaux · FlowBoard</title>
      <div className="space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Tableaux</h1>
            <p className="text-text-muted">Choisis un tableau pour voir ses cartes.</p>
          </div>
          <Button onClick={openCreate}>
            <Plus className="size-4" aria-hidden="true" />
            Nouveau tableau
          </Button>
        </header>

        {isPending && (
          <div role="status" aria-label="Chargement des tableaux">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, i) => (
                <li key={i}>
                  <BoardCardSkeleton />
                </li>
              ))}
            </ul>
          </div>
        )}

        {isError && (
          <div role="alert" className="flex flex-col items-start gap-3 rounded-lg border border-danger p-4">
            <p className="text-danger-text">Impossible de charger tes tableaux. Vérifie ta connexion.</p>
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Réessayer
            </Button>
          </div>
        )}

        {boards && boards.length === 0 && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border p-8 text-center">
            <SquareKanban className="size-10 text-text-muted" aria-hidden="true" />
            <h2 className="font-semibold">Aucun tableau pour l'instant</h2>
            <p className="max-w-sm text-sm text-text-muted">
              Un tableau regroupe les cartes d'un projet, réparties en colonnes « À faire », « En cours » et « Terminé ».
            </p>
            <Button onClick={openCreate}>
              <Plus className="size-4" aria-hidden="true" />
              Créer mon premier tableau
            </Button>
          </div>
        )}

        {boards && boards.length > 0 && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => (
              <li key={board.id}>
                <BoardCard
                  board={board}
                  onEdit={(b) => setModal({ open: true, board: b })}
                  onDelete={deleteWithUndo}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <BoardFormModal open={modal.open} board={modal.board} onClose={() => setModal({ open: false })} />
    </>
  )
}
