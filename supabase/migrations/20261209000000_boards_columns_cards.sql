-- ════════════════════════════════════════════════════════════════════════════
-- FlowBoard · Atelier 04 : tableaux, colonnes, cartes
-- Sécurité : RLS activée sur chaque table ; un utilisateur n'accède qu'à SES données.
-- `owner_id` est rempli par la base (auth.uid()), jamais par le front.
-- ════════════════════════════════════════════════════════════════════════════

-- ── Mise à jour automatique de updated_at ───────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ── Tableaux ────────────────────────────────────────────────────────────────
create table public.boards (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null check (char_length(trim(title)) between 1 and 80),
  color       text not null default 'primary'
              check (color in ('primary', 'accent', 'info', 'success', 'warning', 'danger')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index boards_owner_id_idx on public.boards (owner_id);

-- ── Colonnes ────────────────────────────────────────────────────────────────
create table public.columns (
  id          uuid primary key default gen_random_uuid(),
  board_id    uuid not null references public.boards (id) on delete cascade,
  owner_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null check (char_length(trim(title)) between 1 and 40),
  position    double precision not null default 0,
  created_at  timestamptz not null default now()
);
create index columns_board_id_idx on public.columns (board_id, position);
create index columns_owner_id_idx on public.columns (owner_id);

-- ── Cartes ──────────────────────────────────────────────────────────────────
create table public.cards (
  id           uuid primary key default gen_random_uuid(),
  board_id     uuid not null references public.boards (id) on delete cascade,
  column_id    uuid not null references public.columns (id) on delete cascade,
  owner_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title        text not null check (char_length(trim(title)) between 1 and 120),
  description  text check (description is null or char_length(description) <= 5000),
  label        text check (label is null or label in ('primary', 'accent', 'info', 'success', 'warning', 'danger')),
  due_date     date,
  position     double precision not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index cards_column_id_idx on public.cards (column_id, position);
create index cards_board_id_idx on public.cards (board_id);
create index cards_owner_id_idx on public.cards (owner_id);

create trigger boards_set_updated_at before update on public.boards
  for each row execute function public.set_updated_at();
create trigger cards_set_updated_at before update on public.cards
  for each row execute function public.set_updated_at();

-- ── RLS : activée dans la même migration que les tables ─────────────────────
alter table public.boards  enable row level security;
alter table public.columns enable row level security;
alter table public.cards   enable row level security;

-- (select auth.uid()) : évalué une seule fois par requête (recommandation Supabase).

-- Tableaux : propriétaire uniquement
create policy "boards_select_own" on public.boards for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "boards_insert_own" on public.boards for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy "boards_update_own" on public.boards for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "boards_delete_own" on public.boards for delete to authenticated
  using (owner_id = (select auth.uid()));

-- Colonnes : propriétaire, et le tableau parent doit lui appartenir aussi
create policy "columns_select_own" on public.columns for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "columns_insert_own" on public.columns for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and exists (select 1 from public.boards b where b.id = board_id and b.owner_id = (select auth.uid()))
  );
create policy "columns_update_own" on public.columns for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (select 1 from public.boards b where b.id = board_id and b.owner_id = (select auth.uid()))
  );
create policy "columns_delete_own" on public.columns for delete to authenticated
  using (owner_id = (select auth.uid()));

-- Cartes : propriétaire, et la colonne cible doit être à lui ET dans le même tableau
create policy "cards_select_own" on public.cards for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "cards_insert_own" on public.cards for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.columns c
      where c.id = column_id and c.board_id = cards.board_id and c.owner_id = (select auth.uid())
    )
  );
create policy "cards_update_own" on public.cards for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.columns c
      where c.id = column_id and c.board_id = cards.board_id and c.owner_id = (select auth.uid())
    )
  );
create policy "cards_delete_own" on public.cards for delete to authenticated
  using (owner_id = (select auth.uid()));

-- Les visiteurs non connectés (rôle anon) n'ont aucun droit sur ces tables.
revoke all on public.boards, public.columns, public.cards from anon;

-- ── Colonnes par défaut à la création d'un tableau ──────────────────────────
create or replace function public.create_default_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  insert into public.columns (board_id, owner_id, title, position)
  values (new.id, new.owner_id, 'À faire', 1000),
         (new.id, new.owner_id, 'En cours', 2000),
         (new.id, new.owner_id, 'Terminé', 3000);
  return new;
end;
$$;

create trigger boards_create_default_columns after insert on public.boards
  for each row execute function public.create_default_columns();
