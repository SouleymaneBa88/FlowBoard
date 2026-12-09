import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/**
 * Bloc de chargement animé, à composer pour reproduire la forme du contenu attendu.
 * Masqué aux lecteurs d'écran : c'est le conteneur parent qui annonce le chargement.
 *
 * @example
 * <Skeleton className="h-4 w-32" />
 */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return <div aria-hidden="true" className={cn('animate-pulse rounded-md bg-surface-muted', className)} {...props} />
}
