import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/lib/cn'

/** Barre d'avancement d'un tableau (cartes terminées / total), annoncée comme une vraie progression. */
export function BoardProgress({ done, total, className }: { done: number; total: number; className?: string }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Avancement"
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out" style={{ width: `${percent}%` }} />
      </div>
      <span className="w-10 text-right text-xs font-medium text-text-muted">{percent} %</span>
    </div>
  )
}

/** Avatars superposés des membres (3 au plus, puis « +N »). */
export function MemberStack({ members }: { members: string[] }) {
  const visible = members.slice(0, 3)
  const rest = members.length - visible.length
  return (
    <div className="flex items-center">
      <span className="sr-only">{`Membres : ${members.join(', ')}`}</span>
      {visible.map((name) => (
        <Avatar key={name} name={name} size="sm" className="-ml-1.5 ring-2 ring-surface first:ml-0" />
      ))}
      {rest > 0 && (
        <span
          aria-hidden="true"
          className="-ml-1.5 inline-flex size-7 items-center justify-center rounded-full bg-surface-muted text-[0.7rem] font-medium text-text-muted ring-2 ring-surface"
        >
          +{rest}
        </span>
      )}
    </div>
  )
}
