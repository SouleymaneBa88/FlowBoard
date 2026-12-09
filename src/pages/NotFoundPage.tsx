import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/Button'

/** Page 404 : explique le problème et propose deux sorties. */
export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <>
      <title>Page introuvable · FlowBoard</title>
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4 text-center">
        <p className="text-6xl font-semibold text-primary">404</p>
        <h1 className="text-2xl font-semibold">Page introuvable</h1>
        <p className="max-w-sm text-text-muted">
          Cette page n'existe pas ou a été déplacée. Vérifie l'adresse, ou repars d'un endroit connu.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="secondary" onClick={() => navigate(-1)}>
            Page précédente
          </Button>
          <Button onClick={() => navigate('/')}>Retour au dashboard</Button>
        </div>
      </main>
    </>
  )
}
