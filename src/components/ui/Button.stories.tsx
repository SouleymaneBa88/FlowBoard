import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from './Button'

/**
 * `meta` décrit le composant pour toutes ses stories :
 * titre dans le menu, composant documenté, valeurs par défaut des props.
 */
const meta = preview.meta({
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'], // génère la page « Docs » à partir du TSDoc et des props
  args: {
    children: 'Enregistrer',
    onClick: fn(), // chaque clic s'affiche dans l'onglet « Actions »
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
})

/** Action principale d'un écran (une seule par zone). */
export const Primary = meta.story({ args: { variant: 'primary' } })

/** Action secondaire, à côté d'une action principale. */
export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Annuler' } })

/** Action discrète : barres d'outils, menus. */
export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Filtrer' } })

/** Action destructive : toujours accompagnée d'une confirmation ou d'une annulation possible. */
export const Danger = meta.story({ args: { variant: 'danger', children: 'Supprimer' } })

/** Pendant une requête : spinner, aria-busy et clics bloqués. */
export const Loading = meta.story({ args: { isLoading: true, children: 'Enregistrement…' } })

/** Action indisponible pour le moment. */
export const Disabled = meta.story({ args: { disabled: true } })

/** Les trois tailles côte à côte. */
export const Sizes = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} size="sm">Petit</Button>
      <Button {...args} size="md">Moyen</Button>
      <Button {...args} size="lg">Grand</Button>
    </div>
  ),
})

/** Vue d'ensemble : toutes les variantes, utile pour vérifier le thème sombre. */
export const AllVariants = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
})
