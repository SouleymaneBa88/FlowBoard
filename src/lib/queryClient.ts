import { QueryClient } from '@tanstack/react-query'

/** Client TanStack Query unique : cache des données serveur. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // données considérées fraîches 30 s : pas de refetch inutile
      retry: 1,
      refetchOnWindowFocus: true,
    },
  },
})
