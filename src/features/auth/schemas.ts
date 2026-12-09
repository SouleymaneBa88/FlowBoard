import { z } from 'zod'
import { PASSWORD_MAX_BYTES, PASSWORD_RULES, byteLength } from './password'

/** Email normalisé (espaces retirés, minuscules) et borné (RFC 5321 : 254 caractères). */
const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "L'email est obligatoire.")
  .max(254, 'Email trop long.')
  .pipe(z.email('Adresse email invalide (ex. nom@exemple.com).'))

/** Mot de passe fort : toutes les règles de PASSWORD_RULES + limite bcrypt. */
const strongPassword = PASSWORD_RULES.reduce(
  (schema, rule) => schema.refine(rule.test, `Le mot de passe doit contenir : ${rule.label.toLowerCase()}.`),
  z.string().refine((p) => byteLength(p) <= PASSWORD_MAX_BYTES, 'Mot de passe trop long (72 octets maximum).'),
)

/**
 * Connexion : on ne revalide pas la force du mot de passe (un ancien compte pourrait avoir
 * d'autres règles), seulement des bornes pour refuser les entrées absurdes.
 * `strictObject` refuse toute clé inattendue.
 */
export const loginSchema = z.strictObject({
  email: emailField,
  password: z.string().min(1, 'Le mot de passe est obligatoire.').max(256, 'Mot de passe trop long.'),
})

/** Inscription : nom, email et mot de passe fort, confirmé et différent de l'email. */
export const signupSchema = z
  .strictObject({
    fullName: z
      .string()
      .trim()
      .min(2, 'Ton nom doit contenir au moins 2 caractères.')
      .max(80, 'Ton nom doit contenir au maximum 80 caractères.')
      .regex(/^[\p{L}\p{M}' -]+$/u, 'Lettres, espaces, apostrophes et tirets uniquement.'),
    email: emailField,
    password: strongPassword,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas.',
    path: ['confirmPassword'],
  })
  .refine(
    (data) => {
      const localPart = data.email.split('@')[0] ?? ''
      return localPart.length < 3 || !data.password.toLowerCase().includes(localPart)
    },
    { message: 'Le mot de passe ne doit pas contenir ton email.', path: ['password'] },
  )

/** Types déduits des schémas : une seule source de vérité pour la validation et TypeScript. */
export type LoginValues = z.infer<typeof loginSchema>
export type SignupValues = z.infer<typeof signupSchema>
