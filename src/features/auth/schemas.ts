import { z } from 'zod'

/** Validation du formulaire de connexion. */
export const loginSchema = z.object({
  email: z.email('Adresse email invalide (ex. nom@exemple.com).'),
  password: z.string().min(1, 'Le mot de passe est obligatoire.'),
})

/** Validation du formulaire d'inscription. */
export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Ton nom doit contenir au moins 2 caractères.'),
    email: z.email('Adresse email invalide (ex. nom@exemple.com).'),
    password: z.string().min(8, 'Au moins 8 caractères.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas.',
    path: ['confirmPassword'],
  })

/** Types déduits des schémas : une seule source de vérité pour la validation et TypeScript. */
export type LoginValues = z.infer<typeof loginSchema>
export type SignupValues = z.infer<typeof signupSchema>
