-- ============================================================
-- NAVORA — tambahan: Cari Teman + GPS teman (dari Navora Next.js/D1)
-- Jalankan SEKALI di Supabase: menu SQL Editor > tempel isi ini > Run.
-- Aman dijalankan ulang. Tidak menghapus data lama.
--
-- Syarat: Akun Supabase aktif (signUp/signIn). Cara pakai di aplikasi:
-- teman ditemukan dari tabel public.profiles (email, display_name).
-- =================================================================

-- ---------- 0. Nama tampilan di profil ----------
alter table public.profiles add column if not exists display_name text;

-- Isi nama dari metadata akun saat daftar (bila ada).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name, is_admin)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'display_name', split_part(coalesce(new.email, ''), '@', 1)),
    not exists (select 1 from public.profiles where is_admin)
  )
  on conflict (id) do update
    set email = excluded.email,
        display_name = coalesce(public.profiles.display_name, excluded.display_name);
  return new;
end $$;

-- Profil lama: isi display_name dari email bila kosong.
update public.profiles
set display_name = split_part(email, '@', 1)
where display_name is null and email is not null;

-- Semua pengguna yang sudah masuk dapat melihat profil teman
-- untuk pencarian. Profil hanya berisi id, email, nama, admin.
drop policy if exists "profil cari teman" on public.profiles;
create policy "profil cari teman" on public.profiles
  for select using (auth.uid() is not null);

-- ---------- 1. Pertemanan ----------
create table if not exists public.friendships (
  requester_id uuid not null references auth.users(id) on delete cascade,
  addressee_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);
create index if not exists idx_friendships_requester on public.friendships (requester_id, status);
create index if not exists idx_friendships_addressee on public.friendships (addressee_id, status);
alter table public.friendships enable row level security;

drop policy if exists "teman lihat milik sendiri" on public.friendships;
create policy "teman lihat milik sendiri" on public.friendships
  for select using (auth.uid() = requester_id or auth.uid() = addressee_id);

drop policy if exists "teman kirim permintaan" on public.friendships;
create policy "teman kirim permintaan" on public.friendships
  for insert with check (auth.uid() = requester_id);

-- Terima/tolak hanya oleh penerima permintaan (addressee).
drop policy if exists "teman jawab permintaan" on public.friendships;
create policy "teman jawab permintaan" on public.friendships
  for update using (auth.uid() = addressee_id and status = 'pending')
  with check (auth.uid() = addressee_id);

drop policy if exists "teman hapus milik sendiri" on public.friendships;
create policy "teman hapus milik sendiri" on public.friendships
  for delete using (auth.uid() = requester_id or auth.uid() = addressee_id);

-- ---------- 2. Lokasi GPS ----------
create table if not exists public.locations (
  user_id uuid primary key references auth.users(id) on delete cascade,
  lat double precision,
  lng double precision,
  sharing boolean not null default false,
  updated_at timestamptz
);
alter table public.locations enable row level security;

drop policy if exists "gps lihat milik sendiri" on public.locations;
create policy "gps lihat milik sendiri" on public.locations
  for select using (auth.uid() = user_id);

drop policy if exists "gps tulis milik sendiri" on public.locations;
create policy "gps tulis milik sendiri" on public.locations
  for insert with check (auth.uid() = user_id);

drop policy if exists "gps ubah milik sendiri" on public.locations;
create policy "gps ubah milik sendiri" on public.locations
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "gps hapus milik sendiri" on public.locations;
create policy "gps hapus milik sendiri" on public.locations
  for delete using (auth.uid() = user_id);

-- Teman yang sudah accepted DAN sedang sharing bisa membaca lokasi.
-- Bila sharing dimatikan, lat/lng di aplikasi dibuat NULL, jadi tetap kosong.
drop policy if exists "gps teman accepted" on public.locations;
create policy "gps teman accepted" on public.locations
  for select using (
    sharing = true
    and exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and (
          (f.requester_id = auth.uid() and f.addressee_id = locations.user_id)
          or
          (f.addressee_id = auth.uid() and f.requester_id = locations.user_id)
        )
    )
  );
