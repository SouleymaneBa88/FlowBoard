import { useEffect } from 'react'
import { RouterProvider } from 'react-router/dom'
import { useAuthStore } from '@/features/auth/authStore'
import { router } from './router'

/** Composant racine : suit la session Supabase et affiche la page correspondant à l'URL. */
export function App() {
  // Abonnement unique à la session ; la fonction renvoyée par init() se désabonne.
  useEffect(() => useAuthStore.getState().init(), [])

  return <RouterProvider router={router} />
}
