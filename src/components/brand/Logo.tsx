import { cn } from '@/lib/cn'

/**
 * Symbole de la charte Souleymane BA : une coupe d'où montent des barres,
 * la dernière en émeraude. Prend la couleur du texte (`currentColor`),
 * il s'adapte donc seul au thème clair ou sombre.
 *
 * @example
 * <LogoMark className="h-8 text-text" />
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -2 70 88" className={cn('w-auto shrink-0', className)} aria-hidden="true" focusable="false">
      <path d="M5 55 A30 30 0 0 0 65 55 Z" fill="currentColor" />
      <g strokeWidth="5" strokeLinecap="round" stroke="currentColor">
        <line x1="10" y1="47" x2="10" y2="40" />
        <line x1="20" y1="47" x2="20" y2="32" />
        <line x1="30" y1="47" x2="30" y2="24" />
        <line x1="40" y1="47" x2="40" y2="16" />
        <line x1="50" y1="47" x2="50" y2="8" />
        <line x1="60" y1="47" x2="60" y2="1" className="stroke-emerald" />
      </g>
    </svg>
  )
}

export interface LogoProps {
  /** Masque le nom (sidebar repliée) tout en le gardant pour les lecteurs d'écran. */
  compact?: boolean
  className?: string
}

/** Symbole + nom de l'application, avec la signature de la charte. */
export function Logo({ compact = false, className }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark className="h-8" />
      <span className={cn('flex flex-col leading-none', compact && 'sr-only')}>
        <span className="text-lg font-medium tracking-[0.18em] uppercase">
          Flow<span className="text-emerald">Board</span>
        </span>
        <span className="mt-1 text-[0.65rem] tracking-[0.2em] text-text-muted uppercase">par Souleymane BA</span>
      </span>
    </span>
  )
}
