import type { Session, User } from '@supabase/supabase-js'
import { create } from 'zustand'
import { queryClient } from '@/lib/queryClient'
import { supabase } from '@/lib/supabase'

/** `loading` tant que la session n'a pas été lue au démarrage. */
export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

interface AuthState {
  session: Session | null
  user: User | null
  status: AuthStatus
  /** Lit la session existante puis suit les changements (connexion, déconnexion, refresh). */
  init: () => () => void
}

/**
 * Store global de la session (l'équivalent d'un store Pinia).
 * Supabase est la source de vérité : le store se contente de refléter son état.
 *
 * @example
 * const user = useAuthStore((state) => state.user)
 */
export const useAuthStore = create<AuthState>()((set) => ({
  session: null,
  user: null,
  status: 'loading',

  init: () => {
    const apply = (session: Session | null) => {
      // Déconnexion ou changement de compte : on vide le cache pour ne jamais afficher
      // les données de l'utilisateur précédent.
      if (useAuthStore.getState().user?.id !== session?.user.id) queryClient.clear()
      set({ session, user: session?.user ?? null, status: session ? 'authenticated' : 'unauthenticated' })
    }

    supabase.auth.getSession().then(({ data }) => apply(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => apply(session))

    // Renvoie la fonction de nettoyage (désabonnement).
    return () => data.subscription.unsubscribe()
  },
}))
