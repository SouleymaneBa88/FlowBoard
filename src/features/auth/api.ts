import { supabase } from '@/lib/supabase'
import type { LoginValues, SignupValues } from './schemas'

/** Traduit les erreurs Supabase les plus courantes en messages compréhensibles. */
function toFrenchMessage(message: string): string {
  if (message.includes('Invalid login credentials')) return 'Email ou mot de passe incorrect.'
  if (message.includes('already registered')) return 'Un compte existe déjà avec cet email.'
  if (message.includes('Email not confirmed')) return 'Confirme ton email avant de te connecter.'
  return 'Une erreur est survenue. Réessaie dans un instant.'
}

/** Connecte l'utilisateur. Lève une erreur au message lisible en cas d'échec. */
export async function signIn({ email, password }: LoginValues) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(toFrenchMessage(error.message))
}

/**
 * Crée un compte et enregistre le nom complet dans les métadonnées de l'utilisateur.
 * @returns `needsEmailConfirmation` : vrai si Supabase exige de confirmer l'email avant connexion.
 */
export async function signUp({ fullName, email, password }: SignupValues) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  })
  if (error) throw new Error(toFrenchMessage(error.message))
  return { needsEmailConfirmation: !data.session }
}

/** Déconnecte l'utilisateur. */
export async function signOut() {
  await supabase.auth.signOut()
}
