# ADR 0001 : Supabase pour le backend, Zustand pour l'état global

- **Statut** : accepté
- **Date** : 2026-12-09
- **Atelier** : 03 · Authentification

## Contexte

FlowBoard a besoin d'une authentification (inscription, connexion, session) et d'une base de
données (tableaux, colonnes, cartes) sans développer ni héberger un serveur. Côté front, la
session de l'utilisateur doit être lisible partout (sidebar, routes protégées, requêtes).

## Décision

1. **Supabase** fournit l'authentification et la base PostgreSQL.
2. **Zustand** stocke l'état global côté client, à commencer par la session.
3. Les **données serveur** (tableaux, cartes) ne seront **pas** dans Zustand mais dans
   **TanStack Query** (atelier 04), qui gère cache, chargement et synchronisation.

## Raisons

**Supabase**
- Auth prête à l'emploi (email + mot de passe, puis OAuth si besoin) et session rafraîchie automatiquement.
- Vraie base PostgreSQL : relations tableaux → colonnes → cartes, requêtes SQL.
- Sécurité par **Row Level Security** : chaque utilisateur ne voit que ses données, même avec la clé publique.
- Offre gratuite suffisante pour un projet de portfolio.

**Zustand**
- API minimale (un `create()`, des sélecteurs) : proche de Pinia, que je connais en Vue.
- Pas de provider à placer autour de l'application, contrairement au Context React.
- Les composants ne se ré-affichent que si la partie du store qu'ils lisent change.

## Alternatives écartées

| Option | Pourquoi pas |
|---|---|
| Firebase | Base NoSQL moins adaptée aux relations ; écosystème plus fermé |
| Backend maison (Node, .NET) | Trop de travail pour l'objectif (apprendre React) ; envisagé plus tard (« Et ensuite ? ») |
| Redux Toolkit | Plus de code et de concepts pour un état global très réduit |
| Context React seul | Re-rendu de tous les consommateurs à chaque changement ; suffisant pour le thème, pas pour la suite |

## Conséquences

- Dépendance à un service externe : les clés vont dans `.env.local` (modèle : `.env.example`).
- Les règles RLS devront être écrites pour chaque table (atelier 04).
- Règle de l'équipe : **état serveur → TanStack Query, état client → Zustand**.
