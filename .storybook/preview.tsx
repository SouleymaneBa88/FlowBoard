import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'

// Mêmes styles que l'application (voir src/main.tsx) : police, Tailwind et tokens.
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '../src/styles/index.css'

/**
 * Configuration de l'aperçu Storybook (exécutée dans le navigateur, autour de chaque story).
 */
export default definePreview({
  addons: [addonA11y(), addonDocs()],

  // Une variable globale « theme » + un menu dans la barre d'outils pour la changer.
  globalTypes: {
    theme: {
      description: 'Thème clair ou sombre',
      toolbar: {
        title: 'Thème',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Clair', icon: 'sun' },
          { value: 'dark', title: 'Sombre', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },

  // Un décorateur « enveloppe » chaque story : ici, il applique le thème choisi,
  // exactement comme le fera l'application (classe .dark sur <html>).
  decorators: [
    (Story, context) => {
      document.documentElement.classList.toggle('dark', context.globals.theme === 'dark')
      return <Story />
    },
  ],

  parameters: {
    // Détecte automatiquement les props de type couleur ou date
    // et affiche le bon contrôle (sélecteur de couleur, calendrier).
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // L'audit d'accessibilité signale les erreurs dans l'interface (sans bloquer).
    a11y: { test: 'todo' },
  },
})
