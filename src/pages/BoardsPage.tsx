import { Link } from 'react-router'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

/** Données provisoires : remplacées par Supabase + TanStack Query à l'atelier 04. */
const BOARDS = [
  { id: 'refonte-site', title: 'Refonte du site', meta: '12 cartes · 3 membres', color: 'bg-primary' },
  { id: 'app-mobile', title: 'Application mobile', meta: '8 cartes · 2 membres', color: 'bg-accent' },
  { id: 'marketing', title: 'Campagne marketing', meta: '5 cartes · 4 membres', color: 'bg-info' },
]

/** Liste des tableaux de l'utilisateur. */
export function BoardsPage() {
  return (
    <>
      <title>Tableaux · FlowBoard</title>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">Tableaux</h1>
          <p className="text-text-muted">Choisis un tableau pour voir ses cartes.</p>
        </header>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BOARDS.map((board) => (
            <li key={board.id}>
              <Card
                interactive
                className="relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary"
              >
                <CardHeader>
                  <div className={`h-2 w-12 rounded-sm ${board.color}`} aria-hidden="true" />
                  <CardTitle>
                    <Link to={`/boards/${board.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {board.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{board.meta}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
