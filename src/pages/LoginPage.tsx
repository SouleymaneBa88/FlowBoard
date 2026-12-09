import { Link } from 'react-router'
import { Card, CardDescription, CardHeader } from '@/components/ui/Card'

/** Page de connexion (formulaire et Supabase à l'atelier 03). */
export function LoginPage() {
  return (
    <>
      <title>Connexion · FlowBoard</title>
      <main className="flex min-h-dvh items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <h1 className="text-xl font-semibold">Connexion</h1>
            <CardDescription>Le formulaire arrive à l'atelier 03.</CardDescription>
            <Link to="/" className="mt-2 text-sm font-semibold text-text underline underline-offset-4">
              Aller au dashboard
            </Link>
          </CardHeader>
        </Card>
      </main>
    </>
  )
}
