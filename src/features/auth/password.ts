/**
 * Règles de mot de passe fort, partagées par le schéma Zod et l'indicateur visuel.
 * Doivent rester alignées avec Supabase → Authentication → Providers → Email → Password requirements.
 */
export const PASSWORD_MIN_LENGTH = 12
/** Limite de bcrypt (utilisé par Supabase) : au-delà de 72 octets, le reste est ignoré. */
export const PASSWORD_MAX_BYTES = 72

export interface PasswordRule {
  id: string
  label: string
  test: (password: string) => boolean
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: 'length', label: `${PASSWORD_MIN_LENGTH} caractères minimum`, test: (p) => p.length >= PASSWORD_MIN_LENGTH },
  { id: 'lower', label: 'Une minuscule', test: (p) => /\p{Ll}/u.test(p) },
  { id: 'upper', label: 'Une majuscule', test: (p) => /\p{Lu}/u.test(p) },
  { id: 'digit', label: 'Un chiffre', test: (p) => /\d/.test(p) },
  { id: 'symbol', label: 'Un symbole (ex. ! ? # @ -)', test: (p) => /[^\p{L}\p{N}\s]/u.test(p) },
]

/** Taille réelle en octets (UTF-8) : « é » compte pour 2. */
export function byteLength(value: string): number {
  return new TextEncoder().encode(value).length
}

/**
 * Vérifie si le mot de passe figure dans une fuite de données connue (Have I Been Pwned).
 *
 * k-anonymat : seuls les 5 premiers caractères de son empreinte SHA-1 quittent le navigateur,
 * jamais le mot de passe. Si le service est indisponible, on ne bloque pas l'inscription.
 *
 * @returns `true` si le mot de passe a fuité.
 */
export async function isPasswordPwned(password: string): Promise<boolean> {
  try {
    const digest = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password))
    const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
    const prefix = hash.slice(0, 5)
    const suffix = hash.slice(5)

    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: { 'Add-Padding': 'true' }, // réponses de taille constante (confidentialité)
      signal: AbortSignal.timeout(4000),
    })
    if (!response.ok) return false

    const body = await response.text()
    return body.split('\n').some((line) => {
      const [candidate, count] = line.trim().split(':')
      return candidate === suffix && Number(count) > 0 // count 0 = ligne de remplissage
    })
  } catch {
    return false
  }
}
