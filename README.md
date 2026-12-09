# FlowBoard

Application de gestion de projets au format Kanban, construite pour apprendre React sur un vrai produit : interface soignée, expérience accessible et code documenté.

> 🚧 Projet en cours de construction (atelier 03 / 08).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Storybook · React Router · Zustand · TanStack Query · Supabase

## Démarrer

Prérequis : un projet [Supabase](https://supabase.com) (gratuit).

```bash
cp .env.example .env.local   # puis renseigner l'URL et la clé publique Supabase
npm install
npm run dev               # serveur de développement : http://localhost:5173
npm run build             # build de production
npm run lint              # vérification ESLint
npm run storybook         # catalogue des composants : http://localhost:6006
npm run build-storybook   # version statique du catalogue (dossier storybook-static/)
```

## Design system

- **Tokens** : couleurs, arrondis, ombres et police sont définis une seule fois dans
  [`src/styles/tokens.css`](src/styles/tokens.css) et exposés comme classes Tailwind
  (`bg-surface`, `text-text-muted`, `rounded-lg`…).
- **Thème** : clair par défaut, sombre quand la classe `.dark` est posée sur `<html>`.
- **Storybook** : chaque composant de `src/components/ui/` a sa story
  (`Composant.stories.tsx`) à côté de lui. La barre d'outils permet de basculer
  entre clair et sombre, et l'onglet *Accessibility* audite chaque story.

## Structure

```
src/
├── app/          # démarrage : App, routeur, providers
├── components/   # ui/ (design system) et layout/
├── features/     # auth, boards, cards, filters, dashboard
├── hooks/        # hooks partagés
├── lib/          # clients et utilitaires (Supabase, Query)
├── pages/        # une page par route
├── styles/       # CSS global et tokens
└── types/        # types partagés
```

## Documentation

- [Routes](docs/routes.md)
- Décisions d'architecture (ADR) : [0001 · Supabase et Zustand](docs/adr/0001-supabase-zustand.md)
