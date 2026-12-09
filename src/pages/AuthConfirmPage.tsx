import type { EmailOtpType } from '@supabase/supabase-js'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { LogoMark } from '@/components/brand/Logo'
import { Alert } from '@/components/ui/Alert'
import { buttonClasses } from '@/components/ui/button-variants'
import { confirmEmail } from '@/features/auth/api'
import { useAuthStore } from '@/features/auth/authStore'

/** Types de lien acceptés : tout le reste est refusé avant d'appeler Supabase. */
const EMAIL_OTP_TYPES: EmailOtpType[] = ['signup', 'email', 'invite', 'magiclink', 'recovery', 'email_change']

function isEmailOtpType(value: string | null): value is EmailOtpType {
  return EMAIL_OTP_TYPES.includes(value as EmailOtpType)
}

/**
 * Page d'arrivée du lien de confirmation reçu par email :
 * `/auth/confirm?token_hash=…&type=signup`. Valide le jeton, puis ouvre le dashboard.
 */
export function AuthConfirmPage() {
  const [searchParams] = useSearchParams()
  const status = useAuthStore((state) => state.status)
  const tokenHash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const isValidLink = Boolean(tokenHash) && isEmailOtpType(type)

  const [error, setError] = useState<string>()
  // Un jeton ne sert qu'une fois : en développement, StrictMode lance l'effet deux fois.
  const startedRef = useRef(false)

  useEffect(() => {
    if (!isValidLink || startedRef.current) return
    startedRef.current = true
    confirmEmail(tokenHash!, type as EmailOtpType).catch((e: Error) => setError(e.message))
  }, [isValidLink, tokenHash, type])

  // Session ouverte (par verifyOtp ou déjà présente) : direction le dashboard.
  if (status === 'authenticated') return <Navigate to="/" replace />

  const message = !isValidLink ? 'Ce lien de confirmation est incomplet. Ouvre-le à nouveau depuis ton email.' : error

  return (
    <>
      <title>Confirmation · FlowBoard</title>
      <main className="flex min-h-dvh items-center justify-center p-6">
        <div className="flex w-full max-w-sm animate-enter flex-col items-center gap-6 text-center">
          <LogoMark className={message ? 'h-12 text-text' : 'h-12 animate-pulse text-text'} />
          {message ? (
            <>
              <h1 className="text-2xl font-medium tracking-tight">Confirmation impossible</h1>
              <Alert className="text-left">{message}</Alert>
              <Link to="/login" className={buttonClasses({ className: 'w-full' })}>
                Aller à la connexion
              </Link>
            </>
          ) : (
            <p role="status" className="text-text-muted">
              Confirmation de ton adresse…
            </p>
          )}
        </div>
      </main>
    </>
  )
}
