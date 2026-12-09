# Routes

Définies dans [`src/app/router.tsx`](../src/app/router.tsx) avec React Router (mode « data », `createBrowserRouter`).

| URL | Page | Layout | Accès | Description |
|---|---|---|---|---|
| `/` | `DashboardPage` | `AppLayout` | privé | Vue d'ensemble et statistiques |
| `/boards` | `BoardsPage` | `AppLayout` | privé | Liste des tableaux |
| `/boards/:boardId` | `BoardPage` | `AppLayout` | privé | Un tableau Kanban (`boardId` lu avec `useParams`) |
| `/login` | `LoginPage` | aucun | public | Connexion / inscription |
| `/auth/confirm` | `AuthConfirmPage` | aucun | public | Arrivée du lien de confirmation reçu par email (`token_hash`) |
| `*` | `NotFoundPage` | aucun | public | 404 : retour à la page précédente ou au dashboard |

Les routes privées sont enveloppées par `ProtectedRoute` : sans session, redirection vers `/login`,
puis retour à la page demandée après connexion.

## Layout

`AppLayout` affiche la sidebar (repliable sur desktop, menu coulissant sur mobile)
et la page active à la place de `<Outlet />`.

## Ajouter une route

1. Créer la page dans `src/pages/`.
2. L'ajouter dans `router.tsx` (dans `children` d'`AppLayout` si elle a la sidebar).
3. Si elle doit apparaître dans le menu, l'ajouter à `NAV_ITEMS` dans `Sidebar.tsx`.
4. Mettre à jour ce tableau.
