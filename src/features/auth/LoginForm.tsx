import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { signIn } from './api'
import { loginSchema, type LoginValues } from './schemas'

/**
 * Formulaire de connexion. En cas de succès, le store de session se met à jour
 * et la page de connexion redirige d'elle-même.
 */
export function LoginForm() {
  const [serverError, setServerError] = useState<string>()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })

  async function onSubmit(values: LoginValues) {
    setServerError(undefined)
    try {
      await signIn(values)
    } catch (error) {
      setServerError((error as Error).message)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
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
        autoComplete="current-password"
        maxLength={256}
        error={errors.password?.message}
        {...register('password')}
      />
      {serverError && (
        <p role="alert" className="rounded-md border border-danger px-3 py-2 text-sm text-danger-text">
          {serverError}
        </p>
      )}
      <Button type="submit" size="lg" isLoading={isSubmitting}>
        Se connecter
      </Button>
    </form>
  )
}
