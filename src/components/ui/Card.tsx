import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Props de la Card : celles d'une `<div>` native, plus la variante interactive. */
export interface CardProps extends ComponentProps<'div'> {
  /** Carte cliquable : se soulève légèrement au survol. @default false */
  interactive?: boolean
}

/**
 * Conteneur de base du design system : surface, bordure fine, grand arrondi et ombre douce.
 *
 * Se compose avec ses sous-composants (l'équivalent des slots nommés en Vue) :
 * on assemble seulement les morceaux dont on a besoin.
 *
 * @example
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Refonte du site</CardTitle>
 *     <CardDescription>12 cartes · 3 membres</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>
 *     <Button size="sm">Ouvrir</Button>
 *   </CardFooter>
 * </Card>
 */
export function Card({ interactive = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface text-text shadow-card',
        interactive &&
          'cursor-pointer transition-[box-shadow,transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:shadow-raised',
        className,
      )}
      {...props}
    />
  )
}

/** En-tête de carte : regroupe le titre et la description. */
export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1.5 p-5', className)} {...props} />
}

/**
 * Titre de la carte, rendu en `<h3>` (niveau adapté sous un titre de page `<h1>`
 * et un titre de section `<h2>`). Les lecteurs d'écran s'en servent pour naviguer.
 */
export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-base font-medium tracking-tight', className)} {...props} />
}

/** Texte secondaire sous le titre (méta-informations, résumé). */
export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-sm text-text-muted', className)} {...props} />
}

/** Corps de la carte : contenu principal. */
export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('px-5 pb-5', className)} {...props} />
}

/** Pied de carte : actions, séparées du contenu par une bordure. */
export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex items-center justify-end gap-2 border-t border-border px-5 py-3', className)}
      {...props}
    />
  )
}
