import { Eye, EyeOff } from 'lucide-react'
import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Props de l'Input : toutes celles d'un `<input>` HTML natif
 * (value, onChange, type, placeholder, required…), plus label, aide et erreur.
 */
export interface InputProps extends ComponentProps<'input'> {
  /** Libellé, toujours associé au champ (obligatoire pour l'accessibilité). */
  label: string
  /** Masque visuellement le libellé (il reste lu par les lecteurs d'écran). @default false */
  hideLabel?: boolean
  /** Texte d'aide affiché sous le champ (format attendu, conseil…). */
  hint?: string
  /** Message d'erreur : passe le champ en rouge et l'annonce aux lecteurs d'écran. */
  error?: string
  /** Icône décorative placée à gauche du texte (ex. loupe d'une recherche). */
  leadingIcon?: ReactNode
}

/**
 * Champ de saisie du design system FlowBoard, avec label, aide et erreur.
 * Un champ mot de passe reçoit automatiquement un bouton « afficher / masquer ».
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
export function Input({ label, hideLabel = false, hint, error, leadingIcon, id, type, className, ...props }: InputProps) {
  // useId génère un identifiant unique et stable : relie le label et les messages au champ.
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const [revealed, setRevealed] = useState(false)

  const isPassword = type === 'password'
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className={cn('text-sm font-medium text-text', hideLabel && 'sr-only')}>
        {label}
      </label>

      <div className="relative">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted [&>svg]:size-4">
            {leadingIcon}
          </span>
        )}

        <input
          id={inputId}
          type={isPassword && revealed ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-[0.95rem] text-text shadow-card',
            'placeholder:text-text-muted/70',
            'transition-[border-color,box-shadow] duration-200',
            'hover:border-border-strong',
            'focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 focus-visible:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50',
            leadingIcon && 'pl-10',
            isPassword && 'pr-11',
            error && 'border-danger hover:border-danger focus-visible:border-danger focus-visible:ring-danger/15',
            className,
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            aria-pressed={revealed}
            aria-controls={inputId}
            className="absolute inset-y-0 right-1 my-auto flex size-9 cursor-pointer items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-muted hover:text-text"
          >
            {revealed ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        )}
      </div>

      {hint && (
        <p id={hintId} className="text-sm text-text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="animate-fade text-sm text-danger-text">
          {error}
        </p>
      )}
    </div>
  )
}
