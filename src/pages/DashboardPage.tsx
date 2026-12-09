import { ArrowRight, ArrowUpRight, CircleCheck, Layers, SquareKanban, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/PageHeader'
import { buttonClasses } from '@/components/ui/button-variants'
import { Card } from '@/components/ui/Card'
import { useAuthStore } from '@/features/auth/authStore'
import { BoardProgress } from '@/features/boards/BoardMeta'
import { MOCK_BOARDS } from '@/features/boards/mockBoards'
import { cn } from '@/lib/cn'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

/** Page d'accueil : vue d'ensemble (les vraies statistiques arrivent à l'atelier 07). */
export function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const fullName = (user?.user_metadata.full_name as string | undefined) ?? ''
  const firstName = fullName.split(' ')[0]
  const greeting = new Date().getHours() < 18 ? 'Bonjour' : 'Bonsoir'

  const totalCards = MOCK_BOARDS.reduce((sum, board) => sum + board.cards, 0)
  const doneCards = MOCK_BOARDS.reduce((sum, board) => sum + board.done, 0)
  const progress = totalCards === 0 ? 0 : Math.round((doneCards / totalCards) * 100)

  const kpis = [
    { label: 'Tableaux actifs', value: MOCK_BOARDS.length, icon: SquareKanban },
    { label: 'Cartes au total', value: totalCards, icon: Layers },
    { label: 'Cartes terminées', value: doneCards, icon: CircleCheck },
    { label: 'Avancement global', value: `${progress} %`, icon: TrendingUp },
  ]

  return (
    <>
      <title>Dashboard · FlowBoard</title>
      <div className="space-y-10">
        <PageHeader
          eyebrow={dateFormatter.format(new Date())}
          title={firstName ? `${greeting}, ${firstName}` : greeting}
          description="Voici où en sont tes projets aujourd'hui."
          actions={
            <Link to="/boards" className={buttonClasses()}>
              Mes tableaux
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <section aria-labelledby="kpi-title">
          <h2 id="kpi-title" className="sr-only">
            Indicateurs
          </h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {kpis.map(({ label, value, icon: Icon }, index) => (
              <li key={label} className="animate-enter" style={{ animationDelay: `${index * 60}ms` }}>
                <Card className="flex h-full flex-col gap-6 p-5">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon className="size-[1.1rem]" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-3xl font-medium tracking-tight">{value}</p>
                    <p className="text-sm text-text-muted">{label}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="recent-title" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="recent-title" className="text-xl font-medium tracking-tight">
              Tableaux récents
            </h2>
            <Link to="/boards" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              Tout voir
            </Link>
          </div>

          <Card className="divide-y divide-border overflow-hidden">
            {MOCK_BOARDS.map((board) => (
              <Link
                key={board.id}
                to={`/boards/${board.id}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-muted/60 focus-visible:-outline-offset-2 sm:grid-cols-[auto_1fr_12rem_auto]"
              >
                <span className={cn('size-10 rounded-lg', board.color)} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{board.title}</span>
                  <span className="block truncate text-sm text-text-muted">
                    {board.cards} cartes · modifié {board.updated}
                  </span>
                </span>
                <BoardProgress done={board.done} total={board.cards} className="hidden sm:flex" />
                <ArrowUpRight
                  className="size-4 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </Card>
        </section>
      </div>
    </>
  )
}
