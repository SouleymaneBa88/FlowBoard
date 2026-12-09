import { useState } from 'react'
import { Navigate, useLocation, useSearchParams, type Location } from 'react-router'
import { useAuthStore } from '@/features/auth/authStore'
import { GoogleButton } from '@/features/auth/GoogleButton'
import { LoginForm } from '@/features/auth/LoginForm'
import { SignupForm } from '@/features/auth/SignupForm'
import { cn } from '@/lib/cn'

type Mode = 'login' | 'signup'

/**
 * N'accepte qu'un chemin interne (« /boards ») pour la redirection après connexion :
 * empêche les « open redirects » vers un autre site (ex. « //site-pirate.com »).
 */
function safeRedirectPath(path: string | undefined): string {
  if (!path || !path.startsWith('/') || path.startsWith('//') || path.startsWith('/\\')) return '/'
  return path
}

/** Connexion / inscription en écran partagé (panneau de marque à gauche sur grand écran). */
export function LoginPage() {
  const [mode, setMode] = useState<Mode>('login')
  const status = useAuthStore((state) => state.status)
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [oauthError, setOauthError] = useState<string>()

  // Retour de Google en erreur (refus, annulation…) : message générique, jamais le texte brut de l'URL.
  const error =
    oauthError ?? (searchParams.has('error') ? 'La connexion avec Google a échoué ou a été annulée.' : undefined)

  // Déjà connecté : retour à la page demandée avant la redirection, sinon au dashboard.
  if (status === 'authenticated') {
    const from = (location.state as { from?: Location } | null)?.from?.pathname
    return <Navigate to={safeRedirectPath(from)} replace />
  }

  return (
    <>
      <title>{mode === 'login' ? 'Connexion · FlowBoard' : 'Inscription · FlowBoard'}</title>
      <div className="grid min-h-dvh lg:grid-cols-2">
        <aside className="hidden flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-md bg-primary" aria-hidden="true" />
            <span className="text-lg font-semibold">FlowBoard</span>
          </div>
          <div className="space-y-4">
            <p className="text-4xl font-semibold leading-tight">Tes projets, du « à faire » au « terminé ».</p>
            <p className="text-slate-300">Tableaux Kanban, glisser-déposer et statistiques, en clair comme en sombre.</p>
          </div>
          <p className="text-sm text-slate-400">Projet d'apprentissage React</p>
        </aside>

        <main className="flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-sm space-y-6">
            <header className="space-y-1">
              <h1 className="text-2xl font-semibold">{mode === 'login' ? 'Bon retour ' : 'Créer un compte'}</h1>
              <p className="text-text-muted">
                {mode === 'login' ? 'Connecte-toi pour retrouver tes tableaux.' : 'Quelques secondes suffisent.'}
              </p>
            </header>

            <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1">
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(
                    'h-9 rounded-md text-sm font-semibold text-text-muted transition-colors',
                    mode === m && 'bg-surface text-text shadow-card',
                  )}
                >
                  {m === 'login' ? 'Connexion' : 'Inscription'}
                </button>
              ))}
            </div>

            {error && (
              <p role="alert" className="rounded-md border border-danger px-3 py-2 text-sm text-danger-text">
                {error}
              </p>
            )}

            <GoogleButton onError={setOauthError} />

            <div className="flex items-center gap-3 text-sm text-text-muted" aria-hidden="true">
              <span className="h-px flex-1 bg-border" />
              ou avec ton email
              <span className="h-px flex-1 bg-border" />
            </div>

            {mode === 'login' ? <LoginForm /> : <SignupForm />}
          </div>
        </main>
      </div>
    </>
  )
}
