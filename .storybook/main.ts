import { defineMain } from '@storybook/react-vite/node'

/**
 * Configuration principale de Storybook (exécutée par Node, pas dans le navigateur).
 * Storybook réutilise notre vite.config.ts : Tailwind et l'alias `@/` fonctionnent tels quels.
 */
export default defineMain({
  // Où chercher les stories : à côté de chaque composant, dans src/.
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],

  addons: [
    '@storybook/addon-docs', // page de documentation générée (props + TSDoc)
    '@storybook/addon-a11y', // audit d'accessibilité de chaque story
  ],

  framework: '@storybook/react-vite',
})
