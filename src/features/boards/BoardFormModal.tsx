import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/lib/cn'
import type { Board } from '@/types/database'
import { useCreateBoard, useUpdateBoard } from './hooks'
import { BOARD_COLORS, boardSchema, type BoardValues } from './schemas'

/** Classes complètes (Tailwind doit les trouver telles quelles dans le code). */
const COLOR_CLASSES: Record<(typeof BOARD_COLORS)[number], string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
}

const COLOR_LABELS: Record<(typeof BOARD_COLORS)[number], string> = {
  primary: 'Indigo',
  accent: 'Violet',
  info: 'Cyan',
  success: 'Vert',
  warning: 'Orange',
  danger: 'Rose',
}

export interface BoardFormModalProps {
  open: boolean
  onClose: () => void
  /** Tableau à modifier ; absent = création. */
  board?: Board
}

/** Modale de création / modification d'un tableau. */
export function BoardFormModal({ open, onClose, board }: BoardFormModalProps) {
  const createBoard = useCreateBoard()
  const updateBoard = useUpdateBoard()
  const isEditing = Boolean(board)

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BoardValues>({
    resolver: zodResolver(boardSchema),
    values: { title: board?.title ?? '', color: board?.color ?? 'primary' },
  })

  function close() {
    reset()
    onClose()
  }

  async function onSubmit(values: BoardValues) {
    if (board) await updateBoard.mutateAsync({ boardId: board.id, values })
    else await createBoard.mutateAsync(values)
    close()
  }

  const isPending = createBoard.isPending || updateBoard.isPending

  return (
    <Modal
      open={open}
      onClose={close}
      title={isEditing ? 'Modifier le tableau' : 'Nouveau tableau'}
      footer={
        <>
          <Button variant="secondary" onClick={close}>
            Annuler
          </Button>
          <Button type="submit" form="board-form" isLoading={isPending}>
            {isEditing ? 'Enregistrer' : 'Créer'}
          </Button>
        </>
      }
    >
      <form id="board-form" onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <Input label="Nom du tableau" maxLength={80} autoFocus error={errors.title?.message} {...register('title')} />

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-semibold">Couleur</legend>
          <Controller
            control={control}
            name="color"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {BOARD_COLORS.map((color) => (
                  <label key={color} className="cursor-pointer">
                    <input
                      type="radio"
                      name={field.name}
                      value={color}
                      checked={field.value === color}
                      onChange={() => field.onChange(color)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        'block size-8 rounded-full ring-offset-2 ring-offset-surface peer-checked:ring-2 peer-checked:ring-text peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary',
                        COLOR_CLASSES[color],
                      )}
                    />
                    <span className="sr-only">{COLOR_LABELS[color]}</span>
                  </label>
                ))}
              </div>
            )}
          />
        </fieldset>
      </form>
    </Modal>
  )
}
