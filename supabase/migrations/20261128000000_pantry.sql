-- Menga Cook: pantry (frigo, freezer, dispensa) with expiry dates.
-- Each user sees and changes only their own items (row level security).

create table public.pantry_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  category text not null default 'altro'
    check (category in ('latticini','carne','pesce','verdura','frutta','uova','pane','salse','altro')),
  location text not null default 'frigo'
    check (location in ('frigo','freezer','dispensa')),
  quantity text check (char_length(quantity) <= 40),
  expires_on date not null,
  expiry_estimated boolean not null default false,
  source text not null default 'manuale' check (source in ('manuale','scansione')),
  created_at timestamptz not null default now()
);

create index pantry_items_user_expiry_idx on public.pantry_items (user_id, expires_on);

alter table public.pantry_items enable row level security;

create policy "Leggo i miei prodotti" on public.pantry_items
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Aggiungo i miei prodotti" on public.pantry_items
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Modifico i miei prodotti" on public.pantry_items
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Elimino i miei prodotti" on public.pantry_items
  for delete to authenticated using ((select auth.uid()) = user_id);
