import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Style visuel du bouton, selon l'importance de l'action. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

/** Taille du bouton (hauteur et espacements sur la grille de 4 px). */
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Props du Button : toutes celles d'un `<button>` HTML natif
 * (onClick, type, disabled, aria-*…), plus nos options de design.
 */
export interface ButtonProps extends ComponentProps<'button'> {
  /** Style visuel. `primary` = action principale, `danger` = action destructive. @default 'primary' */
  variant?: ButtonVariant
  /** Taille du bouton. @default 'md' */
  size?: ButtonSize
  /** Affiche un indicateur de chargement et bloque les clics (évite les doubles envois). @default false */
  isLoading?: boolean
}

// Fonds « -hover » par défaut : le texte blanc sur primary/danger clairs
// n'atteint pas le contraste WCAG AA (4,5:1). Au survol, on assombrit encore.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary-hover text-on-primary hover:brightness-90',
  secondary: 'border border-border bg-surface text-text hover:bg-surface-muted',
  ghost: 'bg-transparent text-text hover:bg-surface-muted',
  danger: 'bg-danger-hover text-on-primary hover:brightness-90',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

/**
 * Bouton du design system FlowBoard.
 *
 * Accessible par défaut : focus visible au clavier, `aria-busy` pendant le
 * chargement, et `type="button"` pour ne jamais soumettre un formulaire par erreur.
 *
 * @example
 * <Button onClick={save}>Enregistrer</Button>
 * <Button variant="danger" isLoading={isDeleting}>Supprimer</Button>
 * <Button type="submit" size="lg">Se connecter</Button>
 */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  type = 'button',
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold',
        'transition-[background-color,filter] duration-150',
        'disabled:cursor-not-allowed disabled:opacity-50',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  )
}
