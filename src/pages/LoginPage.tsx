import { ChartColumn, Moon, MoveRight, SquareKanban, Sun } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useLocation, useSearchParams, type Location } from 'react-router'
import { Logo, LogoMark } from '@/components/brand/Logo'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/features/auth/authStore'
import { readCallbackError } from '@/features/auth/callbackError'
import { GoogleButton } from '@/features/auth/GoogleButton'
import { LoginForm } from '@/features/auth/LoginForm'
import { SignupForm } from '@/features/auth/SignupForm'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

type Mode = 'login' | 'signup'

const FEATURES = [
  { icon: SquareKanban, text: 'Des tableaux Kanban clairs, du « à faire » au « terminé ».' },
  { icon: MoveRight, text: 'Des cartes que l’on déplace d’un geste, au clavier comme à la souris.' },
  { icon: ChartColumn, text: 'Des statistiques pour voir l’avancement d’un coup d’œil.' },
]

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
  const { theme, toggleTheme } = useTheme()

  // Erreur au retour d'un lien d'email ou de Google : message choisi par nous, jamais le texte brut de l'URL.
  // Un `?code=` encore présent alors qu'aucune session n'a été ouverte = échange PKCE raté
  // (lien expiré, ou ouvert dans un autre navigateur que celui de l'inscription).
  const callbackError =
    readCallbackError(location.search, location.hash) ??
    (searchParams.has('code') && status === 'unauthenticated'
      ? 'Ce lien a expiré ou a été ouvert dans un autre navigateur. Connecte-toi avec ton email et ton mot de passe.'
      : undefined)
  const error = oauthError ?? callbackError

  // Déjà connecté : retour à la page demandée avant la redirection, sinon au dashboard.
  if (status === 'authenticated') {
    const from = (location.state as { from?: Location } | null)?.from?.pathname
    return <Navigate to={safeRedirectPath(from)} replace />
  }

  return (
    <>
      <title>{mode === 'login' ? 'Connexion · FlowBoard' : 'Inscription · FlowBoard'}</title>
      <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
        {/* Panneau de marque : toujours sombre, aux couleurs du logo. */}
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-ink p-12 text-cream lg:flex xl:p-16">
          <Logo className="[&_.text-text-muted]:text-cream/60" />

          <div className="max-w-md space-y-10">
            <p className="text-5xl leading-[1.1] font-medium tracking-tight xl:text-6xl">
              Organise.
              <br />
              Avance.
              <br />
              <span className="text-emerald">Termine.</span>
            </p>
            <ul className="space-y-4">
              {FEATURES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4 text-cream/75">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-cream/15">
                    <Icon className="size-4 text-emerald" aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between border-t border-cream/10 pt-6 text-sm">
            <div>
              <p className="font-medium tracking-[0.2em] uppercase">
                Souleymane <span className="text-emerald">BA</span>
              </p>
              <p className="text-cream/60">Développeur full stack et IA</p>
            </div>
            <LogoMark className="h-14 text-cream/10" />
          </div>
        </aside>

        <main className="relative flex flex-col items-center justify-center px-4 py-16 sm:px-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className="absolute top-4 right-4"
          >
            {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
          </Button>

          <div className="w-full max-w-sm animate-enter space-y-8">
            <Logo className="text-text lg:hidden" />

            <header className="space-y-2">
              <h1 className="text-3xl font-medium tracking-tight">{mode === 'login' ? 'Bon retour' : 'Créer un compte'}</h1>
              <p className="text-text-muted">
                {mode === 'login' ? 'Connecte-toi pour retrouver tes tableaux.' : 'Quelques secondes suffisent pour commencer.'}
              </p>
            </header>

            <div className="relative grid grid-cols-2 rounded-lg bg-surface-muted p-1">
              {/* Indicateur qui glisse sous l'onglet actif. */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-surface shadow-card transition-transform duration-300 ease-out',
                  mode === 'signup' && 'translate-x-full',
                )}
              />
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(
                    'relative h-9 cursor-pointer rounded-md text-sm font-medium text-text-muted transition-colors duration-200 hover:text-text',
                    mode === m && 'text-text',
                  )}
                >
                  {m === 'login' ? 'Connexion' : 'Inscription'}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {error && <Alert>{error}</Alert>}

              <GoogleButton onError={setOauthError} />

              <div className="flex items-center gap-3 text-xs tracking-[0.15em] text-text-muted uppercase" aria-hidden="true">
                <span className="h-px flex-1 bg-border" />
                ou avec ton email
                <span className="h-px flex-1 bg-border" />
              </div>

              <div key={mode} className="animate-fade">
                {mode === 'login' ? <LoginForm /> : <SignupForm />}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
