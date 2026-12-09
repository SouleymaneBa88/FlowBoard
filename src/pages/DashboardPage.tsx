import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

const KPIS = [
  { label: 'À faire', value: '—', color: 'bg-danger' },
  { label: 'En cours', value: '—', color: 'bg-warning' },
  { label: 'Terminé', value: '—', color: 'bg-success' },
]

/** Page d'accueil : vue d'ensemble (les vraies statistiques arrivent à l'atelier 07). */
export function DashboardPage() {
  return (
    <>
      <title>Dashboard · FlowBoard</title>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-text-muted">L'avancement de tes projets d'un coup d'œil.</p>
        </header>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {KPIS.map((kpi) => (
            <li key={kpi.label}>
              <Card>
                <CardHeader>
                  <CardDescription className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${kpi.color}`} aria-hidden="true" />
                    {kpi.label}
                  </CardDescription>
                  <CardTitle className="text-3xl">{kpi.value}</CardTitle>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
