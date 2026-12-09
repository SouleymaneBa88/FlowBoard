# Sécurité

> Règle d'or : **le navigateur n'est pas une frontière de sécurité.** Toute règle appliquée
> dans le front (validation, accès) doit aussi être appliquée par Supabase (Auth + RLS).

## Menaces et protections

| Menace | Protection dans FlowBoard | Où |
|---|---|---|
| Mots de passe faibles | 12+ caractères, minuscule, majuscule, chiffre, symbole, ≠ email ; **et** règles serveur Supabase | `features/auth/password.ts`, `schemas.ts`, dashboard Supabase |
| Mots de passe ayant fuité | Vérification Have I Been Pwned (k-anonymat : 5 caractères d'empreinte SHA-1 envoyés, jamais le mot de passe) | `password.ts` |
| Force brute / bourrage d'identifiants | Rate limits Supabase Auth, bouton bloqué pendant l'envoi, message « trop de tentatives » ; CAPTCHA en option | dashboard Supabase, `api.ts` |
| Énumération de comptes | Messages génériques (« Email ou mot de passe incorrect », « Impossible de créer le compte… ») | `api.ts` |
| Renvoi d'email abusif | Bouton « Renvoyer l'email » bloqué 60 s entre deux envois, réponse identique que le compte existe ou non ; rate limit Supabase côté serveur | `ResendConfirmationButton.tsx`, `api.ts` |
| Entrées malformées / trop longues | Zod `strictObject` (clés inconnues refusées), normalisation (trim, minuscules), longueurs max, liste blanche de caractères pour le nom | `schemas.ts`, `maxLength` des champs |
| XSS | React échappe tout le texte affiché ; aucun `dangerouslySetInnerHTML` ; CSP stricte (scripts du site uniquement + empreinte du script de thème) | `vercel.json` |
| Vol de session après XSS | CSP + jetons courts rafraîchis automatiquement ; déconnexion **globale** (révoque tous les appareils) | `lib/supabase.ts`, `api.ts` |
| Interception du code OAuth | Flux **PKCE** | `lib/supabase.ts` |
| Open redirect | Redirection après connexion limitée aux chemins internes ; URLs de redirection OAuth en liste blanche côté Supabase | `LoginPage.tsx`, dashboard Supabase |
| Clickjacking | `frame-ancestors 'none'` + `X-Frame-Options: DENY` | `vercel.json` |
| Attaques réseau (HTTP) | HSTS + `upgrade-insecure-requests` | `vercel.json` |
| Fuite de secrets | Seule la clé **publique** est dans le front ; `.env.local` ignoré par Git ; clé `service_role` jamais utilisée côté client | `.gitignore`, `.env.example` |
| Accès aux données d'autrui (endpoints REST) | **RLS activée sur chaque table**, politiques basées sur `auth.uid()` (atelier 04) | migrations SQL |
| Dépendances vulnérables | `npm audit` dans la CI (atelier 08) | GitHub Actions |

## CSP et bibliothèques

- `sonner` (toasts) injecte une balise `<style>` : elle est autorisée par son **empreinte SHA-256**
  (plus celle de la chaîne vide, créée juste avant le remplissage), pas par `'unsafe-inline'`.
  La version est **figée** (`2.0.8`) : en cas de mise à jour, recalculer l'empreinte et la remplacer dans `vercel.json`.
- Le script de thème d'`index.html` est autorisé de la même façon.

## Configuration as code

Les réglages Auth sont décrits dans [`supabase/config.jsonc`](../supabase/config.jsonc)
(mot de passe 12+ avec minuscule, majuscule, chiffre et symbole ; confirmation d'email ;
changement de mot de passe sécurisé ; URLs autorisées). Application :

```bash
npx supabase login                 # une fois
npx supabase link --project-ref <ref>
npx supabase config diff           # voir les différences avec le projet distant
npx supabase config push           # appliquer
```

## Checklist du dashboard Supabase (à faire une fois)

**Authentication → Providers → Email**
- [ ] *Minimum password length* : **12**
- [ ] *Password requirements* : **lowercase, uppercase, digits and symbols**
- [ ] *Confirm email* : **activé** en production (désactivable en développement)
- [ ] *Secure email change* : activé
- [ ] *Leaked password protection* : activé si disponible sur ton plan

**Authentication → Emails → SMTP Settings**
- [ ] *Custom SMTP* : **activé** (Gmail avec mot de passe d'application, Brevo…). Sans lui, Supabase n'envoie
  les emails qu'aux membres de l'organisation, quelques-uns par heure.

**Authentication → Emails → Templates → Confirm signup**
- [ ] Corps : coller [`docs/email-templates/confirm-signup.html`](email-templates/confirm-signup.html).
  Son lien `{{ .SiteURL }}/auth/confirm?token_hash=…` fonctionne sur n'importe quel appareil
  (le lien par défaut, en PKCE, ne marche que dans le navigateur de l'inscription).

**Authentication → URL Configuration**
- [ ] *Site URL* : `http://localhost:5173` (puis l'URL Vercel en production)
- [ ] *Redirect URLs* : uniquement `http://localhost:5173/**` et l'URL de production. Rien d'autre.

**Authentication → Rate Limits** : garder les valeurs par défaut ou les réduire.

**Authentication → Attack Protection** : CAPTCHA (Cloudflare Turnstile) recommandé avant la mise en ligne.

**Authentication → Sessions** : *Refresh token rotation* activée ; durée de vie de l'access token ≤ 1 h.

**Database / Table Editor** : chaque table créée doit avoir **RLS activée** ; vérifier le **Security Advisor** (onglet *Advisors*) après chaque migration.

## Règles pour les données (à partir de l'atelier 04)

1. `alter table … enable row level security;` dans la **même** migration que le `create table`.
2. Une politique par opération (`select`, `insert`, `update`, `delete`), toujours avec `auth.uid()`.
3. Jamais de politique `using (true)` sur des données utilisateur.
4. Les colonnes `owner_id` ont `default auth.uid()` et ne sont jamais envoyées par le front.
