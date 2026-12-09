import type { AuthError } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import type { LoginValues, SignupValues } from './schemas'

/**
 * Traduit les erreurs Supabase en messages lisibles et volontairement génériques :
 * on ne révèle jamais si un email possède déjà un compte (anti-énumération).
 */
function toSafeMessage(error: AuthError): string {
  if (error.status === 429 || error.code === 'over_request_rate_limit' || error.code === 'over_email_send_rate_limit') {
    return 'Trop de tentatives. Patiente quelques minutes avant de réessayer.'
  }
  if (error.code === 'weak_password') return 'Mot de passe trop faible : respecte toutes les règles indiquées.'
  if (error.code === 'email_not_confirmed') return 'Confirme ton email (lien reçu par mail) avant de te connecter.'
  if (error.code === 'invalid_credentials') return 'Email ou mot de passe incorrect.'
  if (error.code === 'user_already_exists' || error.code === 'email_exists') {
    return 'Impossible de créer le compte avec ces informations. Si tu as déjà un compte, connecte-toi.'
  }
  return 'Une erreur est survenue. Réessaie dans un instant.'
}

/** Connecte l'utilisateur. Lève une erreur au message lisible en cas d'échec. */
export async function signIn({ email, password }: LoginValues) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(toSafeMessage(error))
}

/**
 * Crée un compte et enregistre le nom complet dans les métadonnées de l'utilisateur.
 * @returns `needsEmailConfirmation` : vrai si Supabase exige de confirmer l'email avant connexion.
 */
export async function signUp({ fullName, email, password }: SignupValues) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${window.location.origin}/login`,
    },
  })
  if (error) throw new Error(toSafeMessage(error))
  return { needsEmailConfirmation: !data.session }
}

/**
 * Redirige vers Google, puis Supabase renvoie sur /login avec un code échangé
 * automatiquement contre une session (flux PKCE).
 */
export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}/login` },
  })
  if (error) throw new Error(toSafeMessage(error))
}

/** Déconnecte l'utilisateur sur tous ses appareils (révoque les jetons de rafraîchissement). */
export async function signOut() {
  await supabase.auth.signOut({ scope: 'global' })
}
