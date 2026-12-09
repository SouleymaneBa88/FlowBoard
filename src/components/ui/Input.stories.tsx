import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Input } from './Input'

const meta = preview.meta({
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Nom du tableau',
    placeholder: 'Ex. Refonte du site',
    onChange: fn(),
  },
  // Les stories sont affichées dans une colonne de la largeur d'un mobile (375 px).
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
})

/** Champ simple avec son label. */
export const Default = meta.story({})

/** Texte d'aide : précise le format attendu avant la saisie. */
export const WithHint = meta.story({
  args: { label: 'Email', type: 'email', placeholder: 'nom@exemple.com', hint: 'Nous ne partagerons jamais votre email.' },
})

/** Erreur : bordure rouge, message sous le champ, annoncé aux lecteurs d'écran. */
export const WithError = meta.story({
  args: {
    label: 'Email',
    type: 'email',
    defaultValue: 'souleymane@',
    error: 'Adresse email incomplète (ex. nom@exemple.com).',
  },
})

/** Champ non modifiable pour le moment. */
export const Disabled = meta.story({ args: { disabled: true, defaultValue: 'Tableau archivé' } })

/**
 * Input contrôlé (l'équivalent de `v-model`) avec validation en direct.
 * La valeur vit dans un state ; l'erreur est calculée à chaque rendu à partir de cette valeur.
 */
function ControlledExample() {
  const [title, setTitle] = useState('')
  const error = title.length > 30 ? `30 caractères maximum (actuellement ${title.length}).` : undefined

  return (
    <div className="space-y-2">
      <Input
        label="Nom du tableau"
        placeholder="Tape plus de 30 caractères…"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        hint="Visible par tous les membres du tableau."
        error={error}
      />
      <p className="text-sm text-text-muted">
        Valeur du state : <code className="font-semibold text-text">"{title}"</code>
      </p>
    </div>
  )
}

export const Controlled = meta.story({ render: () => <ControlledExample /> })
