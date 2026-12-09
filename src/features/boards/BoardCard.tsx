import { Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import type { BoardWithCount } from './api'

const BAR_CLASSES = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
} as const

export interface BoardCardProps {
  board: BoardWithCount
  onEdit: (board: BoardWithCount) => void
  onDelete: (board: BoardWithCount) => void
}

/** Carte d'un tableau : lien étiré vers le tableau + actions modifier / supprimer. */
export function BoardCard({ board, onEdit, onDelete }: BoardCardProps) {
  const count = board.cards[0]?.count ?? 0

  return (
    <Card
      interactive
      className="relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary"
    >
      <CardHeader>
        <div className={`h-2 w-12 rounded-sm ${BAR_CLASSES[board.color]}`} aria-hidden="true" />
        <CardTitle className="pr-20">
          <Link to={`/boards/${board.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {board.title}
          </Link>
        </CardTitle>
        <CardDescription>{count === 0 ? 'Aucune carte' : `${count} carte${count > 1 ? 's' : ''}`}</CardDescription>
      </CardHeader>

      {/* Au-dessus du lien étiré (relative z-10) pour rester cliquables */}
      <div className="absolute top-2 right-2 z-10 flex gap-1">
        <Button variant="ghost" size="sm" onClick={() => onEdit(board)} aria-label={`Modifier « ${board.title} »`}>
          <Pencil className="size-4" aria-hidden="true" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(board)} aria-label={`Supprimer « ${board.title} »`}>
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </Card>
  )
}

/** Squelette à la forme exacte d'une BoardCard. */
export function BoardCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-2 w-12" />
        <Skeleton className="mt-1 h-5 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
      </CardHeader>
    </Card>
  )
}
