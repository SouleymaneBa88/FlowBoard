import { cn } from '@/lib/cn'

/** Couleurs de la charte, attribuées de façon stable à partir du nom. */
const TONES = ['bg-forest text-cream', 'bg-emerald text-ink', 'bg-clay text-ink', 'bg-info text-ink', 'bg-ink text-cream']

/** Initiales d'un nom : « Souleymane Ba » → « SB », « fassa@mail.com » → « F ». */
function initials(name: string) {
  const words = name.split(/[\s@._-]+/).filter(Boolean)
  return ((words[0]?.[0] ?? '') + (words.length > 1 && !name.includes('@') ? (words[1]?.[0] ?? '') : '')).toUpperCase()
}

/** Petit hachage : un même nom donne toujours la même couleur. */
function toneFor(name: string) {
  let hash = 0
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0
  return TONES[Math.abs(hash) % TONES.length]
}

export interface AvatarProps {
  /** Nom ou email de la personne. */
  name: string
  /** @default 'md' */
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Pastille avec les initiales d'une personne. Décorative : le nom doit
 * toujours être écrit à côté, ou fourni aux lecteurs d'écran par le parent.
 */
export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-medium tracking-wide',
        size === 'sm' ? 'size-7 text-[0.7rem]' : 'size-9 text-sm',
        toneFor(name),
        className,
      )}
    >
      {initials(name) || '?'}
    </span>
  )
}
