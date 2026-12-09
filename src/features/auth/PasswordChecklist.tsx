import { Check, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { PASSWORD_RULES } from './password'

/** Liste des règles du mot de passe, cochées en direct pendant la saisie. */
export function PasswordChecklist({ password }: { password: string }) {
  return (
    <ul className="grid grid-cols-1 gap-1 text-sm sm:grid-cols-2" aria-label="Règles du mot de passe">
      {PASSWORD_RULES.map((rule) => {
        const ok = rule.test(password)
        const Icon = ok ? Check : X
        return (
          <li key={rule.id} className={cn('flex items-center gap-2', ok ? 'text-text' : 'text-text-muted')}>
            <Icon className={cn('size-4 shrink-0', ok ? 'text-success' : 'text-text-muted')} aria-hidden="true" />
            <span>
              {rule.label}
              <span className="sr-only">{ok ? ' : respectée' : ' : non respectée'}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
