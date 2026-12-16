-- NAVORA — tabel tempat wisata tambahan dari admin (global & permanen)
create table if not exists public.wisata_places (
  id uuid primary key default gen_random_uuid(),
  country_key text not null,
  name text not null,
  city text default '',
  desc text default '',
  fact text default '',
  photo_url text,
  created_at timestamptz not null default now()
);
alter table public.wisata_places enable row level security;

drop policy if exists "wisata lihat semua" on public.wisata_places;
create policy "wisata lihat semua" on public.wisata_places for select using (true);

drop policy if exists "wisata admin tambah" on public.wisata_places;
create policy "wisata admin tambah" on public.wisata_places
  for insert with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

drop policy if exists "wisata admin ubah" on public.wisata_places;
create policy "wisata admin ubah" on public.wisata_places
  for update using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));

drop policy if exists "wisata admin hapus" on public.wisata_places;
create policy "wisata admin hapus" on public.wisata_places
  for delete using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin));
