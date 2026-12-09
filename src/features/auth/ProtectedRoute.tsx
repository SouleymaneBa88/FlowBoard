import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from './authStore'

/**
 * Garde des routes privées : attend la lecture de la session, puis affiche la page
 * ou redirige vers /login en mémorisant la page demandée (pour y revenir après connexion).
 */
export function ProtectedRoute() {
  const status = useAuthStore((state) => state.status)
  const location = useLocation()

  if (status === 'loading') {
    return (
      <div role="status" className="flex min-h-dvh items-center justify-center">
        <span className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" aria-hidden="true" />
        <span className="sr-only">Chargement de la session…</span>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
