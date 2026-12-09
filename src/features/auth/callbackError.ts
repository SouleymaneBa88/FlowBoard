/**
 * Lit l'erreur que Supabase ajoute à l'URL de retour (lien d'email ou connexion Google).
 * Selon le flux, elle est dans la query (`?error=…`) ou dans le fragment (`#error=…`).
 * On ne montre jamais le texte brut de l'URL : seulement nos propres messages.
 *
 * @returns Un message lisible, ou `undefined` s'il n'y a pas d'erreur.
 */
export function readCallbackError(search: string, hash: string): string | undefined {
  const query = new URLSearchParams(search)
  const fragment = new URLSearchParams(hash.replace(/^#/, ''))
  const error = query.get('error') ?? fragment.get('error')
  if (!error) return undefined

  const code = query.get('error_code') ?? fragment.get('error_code')
  if (code === 'otp_expired') {
    return 'Ce lien de confirmation a expiré ou a déjà été utilisé. Connecte-toi, ou inscris-toi à nouveau pour recevoir un nouveau lien.'
  }
  if (error === 'access_denied') return 'La connexion a été annulée.'
  return 'La connexion a échoué. Réessaie dans un instant.'
}
