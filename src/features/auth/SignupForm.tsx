import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { signUp } from './api'
import { PasswordChecklist } from './PasswordChecklist'
import { ResendConfirmationButton } from './ResendConfirmationButton'
import { isPasswordPwned } from './password'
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
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema), mode: 'onTouched' })
  const password = useWatch({ control, name: 'password' }) ?? ''

  async function onSubmit(values: SignupValues) {
    setServerError(undefined)
    if (await isPasswordPwned(values.password)) {
      setError('password', {
        message: 'Ce mot de passe apparaît dans une fuite de données connue. Choisis-en un autre.',
      })
      return
    }
    try {
      const { needsEmailConfirmation } = await signUp(values)
      if (needsEmailConfirmation) setConfirmationSentTo(values.email)
    } catch (error) {
      setServerError((error as Error).message)
    }
  }

  if (confirmationSentTo) {
    return (
      <div className="flex flex-col gap-4">
        {/* Message volontairement prudent : si l'adresse a déjà un compte confirmé, Supabase répond
            « succès » sans rien envoyer (anti-énumération). On ne promet donc pas un email à coup sûr. */}
        <Alert tone="success">
          Vérifie ta boîte <strong className="font-medium">{confirmationSentTo}</strong> : si cette adresse n'a pas
          encore de compte confirmé, un lien de confirmation vient d'y être envoyé.
        </Alert>
        <p className="text-sm text-text-muted">
          Tu as déjà un compte ? Connecte-toi directement. Rien reçu après quelques minutes ? Regarde dans tes
          spams, ou renvoie l'email.
        </p>
        <ResendConfirmationButton email={confirmationSentTo} startWithCooldown />
        <button
          type="button"
          onClick={() => setConfirmationSentTo(undefined)}
          className="cursor-pointer self-center text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Ce n'est pas la bonne adresse ?
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <Input label="Nom complet" autoComplete="name" maxLength={80} error={errors.fullName?.message} {...register('fullName')} />
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        spellCheck={false}
        maxLength={254}
        error={errors.email?.message} {...register('email')} />
      <Input
        label="Mot de passe"
        type="password"
        autoComplete="new-password"
        maxLength={128}
        error={errors.password?.message}
        {...register('password')}
      />
      <PasswordChecklist password={password} />
      <Input
        label="Confirmer le mot de passe"
        type="password"
        autoComplete="new-password"
        maxLength={128}
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      {serverError && <Alert>{serverError}</Alert>}
      <Button type="submit" size="lg" className="mt-1" isLoading={isSubmitting}>
        Créer mon compte
      </Button>
    </form>
  )
}
