import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { signUp } from './api'
import { signupSchema, type SignupValues } from './schemas'

/**
 * Formulaire d'inscription. Si Supabase exige une confirmation par email,
 * affiche un message au lieu de connecter directement.
 */
export function SignupForm() {
  const [serverError, setServerError] = useState<string>()
  const [confirmationSentTo, setConfirmationSentTo] = useState<string>()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) })

  async function onSubmit(values: SignupValues) {
    setServerError(undefined)
    try {
      const { needsEmailConfirmation } = await signUp(values)
      if (needsEmailConfirmation) setConfirmationSentTo(values.email)
    } catch (error) {
      setServerError((error as Error).message)
    }
  }

  if (confirmationSentTo) {
    return (
      <p role="status" className="rounded-md bg-surface-muted p-4 text-sm">
        Compte créé ! Un lien de confirmation a été envoyé à <strong className="font-semibold">{confirmationSentTo}</strong>.
        Clique dessus, puis connecte-toi.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Input label="Nom complet" autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
      <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Input
        label="Mot de passe"
        type="password"
        autoComplete="new-password"
        hint="8 caractères minimum."
        error={errors.password?.message}
        {...register('password')}
      />
      <Input
        label="Confirmer le mot de passe"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      {serverError && (
        <p role="alert" className="rounded-md border border-danger px-3 py-2 text-sm text-danger-text">
          {serverError}
        </p>
      )}
      <Button type="submit" size="lg" isLoading={isSubmitting}>
        Créer mon compte
      </Button>
    </form>
  )
}
