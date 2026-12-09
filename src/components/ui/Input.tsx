import { useId, type ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/**
 * Props de l'Input : toutes celles d'un `<input>` HTML natif
 * (value, onChange, type, placeholder, required…), plus label, aide et erreur.
 */
export interface InputProps extends ComponentProps<'input'> {
  /** Libellé visible, toujours associé au champ (obligatoire pour l'accessibilité). */
  label: string
  /** Texte d'aide affiché sous le champ (format attendu, conseil…). */
  hint?: string
  /** Message d'erreur : passe le champ en rouge et l'annonce aux lecteurs d'écran. */
  error?: string
}

/**
 * Champ de saisie du design system FlowBoard, avec label, aide et erreur.
 *
 * S'utilise de préférence en **input contrôlé** (l'équivalent de `v-model`) :
 * la valeur vit dans un state React, l'input l'affiche et la met à jour via `onChange`.
 *
 * @example
 * const [email, setEmail] = useState('')
 * <Input
 *   label="Email"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   error={emailError}
 * />
 */
export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  // useId génère un identifiant unique et stable : relie le label et les messages au champ,
  // même si plusieurs Input identiques sont affichés sur la même page.
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`

  // Liste des éléments qui « décrivent » le champ, lus par les lecteurs d'écran.
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-semibold text-text">
        {label}
      </label>

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-text',
          'placeholder:text-text-muted',
          'transition-colors duration-150 hover:border-text-muted',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-danger hover:border-danger',
          className,
        )}
        {...props}
      />

      {hint && (
        <p id={hintId} className="text-sm text-text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-sm text-danger-text">
          {error}
        </p>
      )}
    </div>
  )
}
