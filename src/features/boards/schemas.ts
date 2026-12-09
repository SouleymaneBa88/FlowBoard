import { z } from 'zod'

export const BOARD_COLORS = ['primary', 'accent', 'info', 'success', 'warning', 'danger'] as const

/** Validation du formulaire de tableau (mêmes limites que la base : 1 à 80 caractères). */
export const boardSchema = z.strictObject({
  title: z.string().trim().min(1, 'Le nom est obligatoire.').max(80, '80 caractères maximum.'),
  color: z.enum(BOARD_COLORS),
})

export type BoardValues = z.infer<typeof boardSchema>
