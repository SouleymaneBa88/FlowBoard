import { RotateCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { resendConfirmation } from './api'

/** Délai entre deux envois : Supabase refuse un nouvel email avant 60 secondes. */
const COOLDOWN_SECONDS = 60

export interface ResendConfirmationButtonProps {
  /** Adresse à laquelle renvoyer le lien. */
  email: string
  /** Un email vient déjà de partir (après l'inscription) : on démarre directement le délai. @default false */
  startWithCooldown?: boolean
}

/**
 * Bouton « Renvoyer l'email de confirmation », avec compte à rebours
 * entre deux envois et retour visible (succès ou erreur).
 *
 * @example
 * <ResendConfirmationButton email="nom@exemple.com" startWithCooldown />
 */
export function ResendConfirmationButton({ email, startWithCooldown = false }: ResendConfirmationButtonProps) {
  const [secondsLeft, setSecondsLeft] = useState(startWithCooldown ? COOLDOWN_SECONDS : 0)
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string }>()

  // Compte à rebours : une seconde de moins à chaque tick, jusqu'à 0.
  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  async function handleClick() {
    setIsSending(true)
    setFeedback(undefined)
    try {
      await resendConfirmation(email)
      setFeedback({ tone: 'success', message: 'Un nouvel email vient de partir. Pense à regarder dans tes spams.' })
      setSecondsLeft(COOLDOWN_SECONDS)
    } catch (error) {
      setFeedback({ tone: 'error', message: (error as Error).message })
    } finally {
      setIsSending(false)
    }
  }

  const waiting = secondsLeft > 0

  return (
    <div className="flex flex-col gap-3">
      <Button variant="secondary" onClick={handleClick} isLoading={isSending} disabled={waiting} className="w-full">
        {!isSending && <RotateCw className="size-4" aria-hidden="true" />}
        {waiting ? `Renvoyer l'email (${secondsLeft} s)` : "Renvoyer l'email de confirmation"}
      </Button>
      {feedback && <Alert tone={feedback.tone}>{feedback.message}</Alert>}
    </div>
  )
}
