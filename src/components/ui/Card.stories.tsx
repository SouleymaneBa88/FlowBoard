import preview from '../../../.storybook/preview'
import { Button } from './Button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card'

const meta = preview.meta({
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
})

/** Le minimum : un titre et une description. */
export const Simple = meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Refonte du site</CardTitle>
        <CardDescription>12 cartes · 3 membres</CardDescription>
      </CardHeader>
    </Card>
  ),
})

/** Toutes les briques assemblées : en-tête, contenu et actions. */
export const Complete = meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Supprimer le tableau ?</CardTitle>
        <CardDescription>« Refonte du site » et ses 12 cartes</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Tu pourras annuler cette action pendant 5 secondes.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm">
          Annuler
        </Button>
        <Button variant="danger" size="sm">
          Supprimer
        </Button>
      </CardFooter>
    </Card>
  ),
})

/**
 * Carte cliquable et accessible au clavier (« lien étiré ») : le vrai lien est sur le titre,
 * et son pseudo-élément `::after` s'étend sur toute la carte pour la rendre cliquable.
 * Le focus clavier du lien entoure toute la carte.
 */
export const Interactive = meta.story({
  render: () => (
    <Card interactive className="relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary">
      <CardHeader>
        <div className="h-2 w-12 rounded-sm bg-primary" aria-hidden="true" />
        <CardTitle>
          <a href="#board-1" className="after:absolute after:inset-0 focus-visible:outline-none">
            Maquettes
          </a>
        </CardTitle>
        <CardDescription>Échéance : 15 décembre</CardDescription>
      </CardHeader>
    </Card>
  ),
})

/** Grille de cartes KPI, comme sur le futur dashboard (1 colonne sur mobile, 3 au-delà). */
export const KpiGrid = meta.story({
  decorators: [(Story) => <div className="max-w-3xl">{Story()}</div>],
  render: () => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {[
        { label: 'À faire', value: 8, color: 'bg-danger' },
        { label: 'En cours', value: 5, color: 'bg-warning' },
        { label: 'Terminé', value: 14, color: 'bg-success' },
      ].map((kpi) => (
        <Card key={kpi.label}>
          <CardHeader>
            <CardDescription className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${kpi.color}`} aria-hidden="true" />
              {kpi.label}
            </CardDescription>
            <CardTitle className="text-3xl">{kpi.value}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  ),
})
