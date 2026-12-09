import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'

/** Page 404 : explique le problème et propose deux sorties. */
export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <>
      <title>Page introuvable · FlowBoard</title>
      <main className="flex min-h-dvh items-center justify-center p-6">
        <div className="flex max-w-md animate-enter flex-col items-center gap-6 text-center">
          <LogoMark className="h-14 text-text" />
          <div className="space-y-3">
            <p className="text-sm font-medium tracking-[0.3em] text-primary uppercase">Erreur 404</p>
            <h1 className="text-4xl font-medium tracking-tight">Cette page n'existe pas</h1>
            <p className="text-text-muted">
              Elle a peut-être été déplacée, ou l'adresse contient une faute. Repars d'un endroit connu.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Page précédente
            </Button>
            <Button onClick={() => navigate('/')}>Retour au dashboard</Button>
          </div>
        </div>
      </main>
    </>
  )
}
