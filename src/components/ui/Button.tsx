import type { ComponentProps } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './button-variants'

export type { ButtonSize, ButtonVariant }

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
      className={buttonClasses({ variant, size, className })}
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
