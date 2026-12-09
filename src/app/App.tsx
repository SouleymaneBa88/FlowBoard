import { RouterProvider } from 'react-router/dom'
import { router } from './router'

/** Composant racine : affiche la page correspondant à l'URL. */
export function App() {
  return <RouterProvider router={router} />
}
