import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { queryKeys } from '@/lib/queryKeys'
import { createBoard, deleteBoard, fetchBoard, fetchBoards, updateBoard, type BoardWithCount } from './api'
import type { BoardValues } from './schemas'

/** Délai pendant lequel une suppression peut être annulée (règle UX : 5 s). */
const UNDO_DELAY_MS = 5000

/** Liste des tableaux (cache partagé, rafraîchi automatiquement). */
export function useBoards() {
  return useQuery({ queryKey: queryKeys.boards.list(), queryFn: fetchBoards })
}

/** Un tableau et ses colonnes. */
export function useBoard(boardId: string) {
  return useQuery({ queryKey: queryKeys.boards.detail(boardId), queryFn: () => fetchBoard(boardId) })
}

/** Création d'un tableau, puis rafraîchissement de la liste. */
export function useCreateBoard() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createBoard,
    onSuccess: (board) => {
      toast.success(`Tableau « ${board.title} » créé.`)
      return queryClient.invalidateQueries({ queryKey: queryKeys.boards.all })
    },
    onError: (error) => toast.error(error.message),
  })
}

/** Modification d'un tableau. */
export function useUpdateBoard() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ boardId, values }: { boardId: string; values: BoardValues }) => updateBoard(boardId, values),
    onSuccess: () => {
      toast.success('Tableau modifié.')
      return queryClient.invalidateQueries({ queryKey: queryKeys.boards.all })
    },
    onError: (error) => toast.error(error.message),
  })
}

/**
 * Suppression annulable : le tableau disparaît tout de suite de l'écran (réponse < 100 ms),
 * un toast propose « Annuler » pendant 5 s, et la suppression réelle n'a lieu qu'ensuite.
 */
export function useDeleteBoardWithUndo() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: deleteBoard,
    onError: (error) => {
      toast.error(error.message)
      return queryClient.invalidateQueries({ queryKey: queryKeys.boards.all }) // réaffiche le tableau
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.boards.all }),
  })

  function deleteWithUndo(board: BoardWithCount) {
    const listKey = queryKeys.boards.list()
    const previous = queryClient.getQueryData<BoardWithCount[]>(listKey)

    // 1. Retrait immédiat de l'écran (mise à jour optimiste du cache)
    queryClient.setQueryData<BoardWithCount[]>(listKey, (boards) => boards?.filter((b) => b.id !== board.id))

    // 2. Suppression réelle différée
    const timer = window.setTimeout(() => mutation.mutate(board.id), UNDO_DELAY_MS)

    // 3. Toast avec annulation
    toast(`Tableau « ${board.title} » supprimé.`, {
      duration: UNDO_DELAY_MS,
      action: {
        label: 'Annuler',
        onClick: () => {
          window.clearTimeout(timer)
          queryClient.setQueryData(listKey, previous)
          toast.success('Suppression annulée.')
        },
      },
    })
  }

  return { deleteWithUndo }
}
