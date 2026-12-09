/**
 * Clés de requête TanStack Query, centralisées ici.
 *
 * Une clé identifie une donnée dans le cache. Les centraliser évite les fautes de frappe
 * et permet d'invalider toute une famille d'un coup :
 * `queryClient.invalidateQueries({ queryKey: queryKeys.boards.all })` rafraîchit liste ET détails.
 *
 * Structure hiérarchique : ['boards'] ⊃ ['boards', 'list'] et ['boards', 'detail', id].
 */
export const queryKeys = {
  boards: {
    all: ['boards'] as const,
    list: () => [...queryKeys.boards.all, 'list'] as const,
    detail: (boardId: string) => [...queryKeys.boards.all, 'detail', boardId] as const,
  },
}
