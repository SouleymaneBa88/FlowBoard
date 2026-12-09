import { CircleAlert, CircleCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface AlertProps {
  /** `error` est annoncé immédiatement (role="alert"), `success` poliment (role="status"). @default 'error' */
  tone?: 'error' | 'success'
  children: ReactNode
  className?: string
}

/**
 * Message en encadré (erreur serveur, confirmation…), avec icône.
 *
 * @example
 * {serverError && <Alert>{serverError}</Alert>}
 */
export function Alert({ tone = 'error', children, className }: AlertProps) {
  const Icon = tone === 'error' ? CircleAlert : CircleCheck
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex animate-fade items-start gap-3 rounded-lg border px-4 py-3 text-sm',
        tone === 'error' ? 'border-danger/30 bg-danger/8 text-danger-text' : 'border-primary/25 bg-primary-soft text-text',
        className,
      )}
    >
      <Icon className={cn('mt-0.5 size-4 shrink-0', tone === 'success' && 'text-primary')} aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}
