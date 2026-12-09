# FlowBoard

Application de gestion de projets au format Kanban, construite pour apprendre React sur un vrai produit : interface soignée, expérience accessible et code documenté.

> 🚧 Projet en cours de construction (atelier 00 / 08).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · React Router · Zustand · TanStack Query · Supabase

## Démarrer

```bash
npm install
npm run dev      # serveur de développement : http://localhost:5173
npm run build    # build de production
npm run lint     # vérification ESLint
```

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
