import { cn } from '@/lib/cn'

/** Style visuel du bouton, selon l'importance de l'action. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

/** Taille du bouton (hauteur sur la grille de 4 px). `icon` = bouton carré pour une icône seule. */
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary shadow-card hover:bg-primary-hover hover:shadow-raised',
  secondary:
    'border border-border bg-surface text-text shadow-card hover:border-border-strong hover:bg-surface-muted',
  ghost: 'bg-transparent text-text-muted hover:bg-surface-muted hover:text-text',
  danger: 'bg-danger-strong text-on-danger shadow-card hover:brightness-110',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'size-9 p-0',
}

/**
 * Classes d'un bouton, réutilisables sur un lien (`<Link>`) qui doit
 * ressembler à un bouton sans en être un (la sémantique reste celle d'un lien).
 *
 * @example
 * <Link to="/boards" className={buttonClasses({ variant: 'secondary' })}>Mes tableaux</Link>
 */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg font-medium tracking-wide whitespace-nowrap select-none',
    'transition-[background-color,border-color,color,box-shadow,filter,transform] duration-200 ease-out',
    'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  )
}
