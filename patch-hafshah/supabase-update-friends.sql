-- ============================================================
-- NAVORA — Cari Teman + GPS teman (Supabase)
-- Jalankan SEKALI di SQL Editor, lalu Run. Aman dijalankan ulang.
-- SQL ini tidak menghapus data lama.
--
-- Privasi:
-- - Email di public.profiles TIDAK bisa dibaca pengguna lain.
--   Kebijakan lama "profil cari teman" dan "profil sendiri" untuk
--   SELECT pada profiles dihapus di bawah agar tidak ada jalan baca email.
-- - Pencarian teman hanya lewat fungsi search_profiles di bawah.
--   Email hanya cocok bila ditulis persis. Hasilnya hanya id + nama.
-- - GPS teman hanya terbaca bila: pertemanan accepted, sharing=true,
--   dan posisi baru saja diperbarui (kurang dari 10 menit).
-- ============================================================

-- ---------- 0. Nama tampilan ----------
alter table public.profiles add column if not exists display_name text;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_name text;
begin
  v_name := coalesce(
    nullif(new.raw_user_meta_data ->> 'name', ''),
    nullif(new.raw_user_meta_data ->> 'display_name', ''),
    'Teman'
  );
  -- Bersihkan markup HTML dan batasi panjang nama tampilan.
  v_name := left(regexp_replace(v_name, '<[^>]*>', '', 'g'), 50);
  if btrim(v_name) = '' then v_name := 'Teman'; end if;
  insert into public.profiles (id, email, display_name, is_admin)
  values (
    new.id,
    new.email,
    v_name,
    not exists (select 1 from public.profiles where is_admin)
  )
  on conflict (id) do update
    set email = excluded.email,
        display_name = case
          when public.profiles.display_name = 'Teman' then excluded.display_name
          else public.profiles.display_name
        end;
  return new;
end $$;

-- Profil lama: beri nama umum bila kosong. Jangan pakai bagian depan email.
-- Markup HTML dan nama terlalu panjang juga dibersihkan.
update public.profiles
set display_name = 'Teman'
where display_name is null or btrim(display_name) = '';

update public.profiles
set display_name = left(regexp_replace(display_name, '<[^>]*>', '', 'g'), 50)
where display_name is not null and display_name <> left(regexp_replace(display_name, '<[^>]*>', '', 'g'), 50);

-- Akun lama yang belum punya baris profil atau emailnya kosong:
-- buat lengkapi dari auth.users, supaya pencarian lewat email selalu menemukan akun.
insert into public.profiles (id, email, display_name, is_admin)
select
  u.id,
  u.email,
  left(regexp_replace(coalesce(
    nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''),
    'Teman'
  ), '<[^>]*>', '', 'g'), 50),
  false
from auth.users u
on conflict (id) do update
  set email = excluded.email,
      display_name = case
        when public.profiles.display_name is null
          or btrim(public.profiles.display_name) = ''
          or public.profiles.display_name = 'Teman'
        then excluded.display_name
        else public.profiles.display_name
      end;

-- Hapus semua kebijakan baca profil lama. RLS tetap menyala.
alter table public.profiles enable row level security;

drop policy if exists "profil sendiri" on public.profiles;
drop policy if exists "profil cari teman" on public.profiles;
-- Tidak ada kebijakan SELECT untuk pengguna biasa di profiles.
-- Panel admin cek status admin lewat my_is_admin() di bawah.
-- Kebijakan is_admin pada tabel lain (guide_entries, posts) tetap jalan:
-- pengecekan di dalam kebijakan tabel lain membaca profiles sebagai
-- pemilik tabel, jadi tidak butuh kebijakan baca untuk pengguna.

-- Pencarian teman. Keamanan:
-- - Harus sudah masuk (auth.uid() tidak boleh null).
-- - Nama: cocok sebagian, minimal 2 huruf.
-- - Email: hanya cocok persis (lower), bukan sebagian.
-- - Hasil hanya id + display_name. Email tidak pernah keluar.
create or replace function public.search_profiles(q text)
returns table (id uuid, display_name text)
language plpgsql security definer set search_path = public as $$
declare
  term text := btrim(coalesce(q, ''));
  pat text;
begin
  if auth.uid() is null then
    return;
  end if;
  if length(term) < 2 then
    return;
  end if;
  pat := '%' || replace(replace(replace(term, '\', '\\'), '%', '\%'), '_', '\_') || '%';
  -- Email dicocokkan persis (tanpa beda huruf besar/kecil), diambil dari
  -- auth.users, auth.identities (email lama/berubah setelah daftar), dan
  -- profiles supaya akun lama tetap bisa ditemukan. Nama dicocokkan sebagian.
  return query
  select
    u.id,
    coalesce(
      nullif(btrim(p.display_name), ''),
      left(regexp_replace(coalesce(
        nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
        nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''),
        'Teman'
      ), '<[^>]*>', '', 'g'), 50),
      'Teman'
    ) as display_name
  from auth.users u
  left join public.profiles p on p.id = u.id
  where u.id <> auth.uid()
    and (
      coalesce(p.display_name, '') ilike pat
      or coalesce(u.raw_user_meta_data ->> 'name', '') ilike pat
      or coalesce(u.raw_user_meta_data ->> 'display_name', '') ilike pat
      or lower(btrim(coalesce(u.email, p.email, ''))) = lower(term)
      or exists (
        select 1
        from auth.identities i
        where i.user_id = u.id
          and (
            lower(btrim(coalesce(i.identity_data ->> 'email', ''))) = lower(term)
            or (i.provider = 'email' and lower(btrim(coalesce(i.provider_id, ''))) = lower(term))
          )
      )
    )
  order by 2 nulls last, 1
  limit 10;
end $$;

revoke all on function public.search_profiles(text) from public;
grant execute on function public.search_profiles(text) to authenticated;

-- Detail nama teman (accepted, atau pengirim permintaan pending ke saya).
-- Hasil hanya id + nama. Email tidak ikut.
create or replace function public.friend_profiles(ids uuid[])
returns table (id uuid, display_name text)
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or ids is null or cardinality(ids) = 0 then
    return;
  end if;
  return query
  select p.id, coalesce(p.display_name, 'Teman')
  from public.profiles p
  where p.id = any(ids)
    and exists (
      select 1 from public.friendships f
      where (
        f.status = 'accepted'
        and (
          (f.requester_id = auth.uid() and f.addressee_id = p.id)
          or
          (f.addressee_id = auth.uid() and f.requester_id = p.id)
        )
      ) or (
        f.status = 'pending'
        and f.requester_id = p.id
        and f.addressee_id = auth.uid()
      )
    );
end $$;

revoke all on function public.friend_profiles(uuid[]) from public;
grant execute on function public.friend_profiles(uuid[]) to authenticated;

-- Status admin milik sendiri, untuk panel admin.
create or replace function public.my_is_admin()
returns boolean
language sql security definer set search_path = public as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = auth.uid()), false);
$$;

revoke all on function public.my_is_admin() from public;
grant execute on function public.my_is_admin() to authenticated;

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

-- Kirim permintaan: harus dari diri sendiri, status harus standar,
-- dan belum ada baris berlawanan arah untuk pasangan yang sama.
drop policy if exists "teman kirim permintaan" on public.friendships;
create policy "teman kirim permintaan" on public.friendships
  for insert with check (
    auth.uid() = requester_id
    and requester_id <> addressee_id
    and status = 'pending'
    and not exists (
      select 1 from public.friendships f
      where f.requester_id = addressee_id
        and f.addressee_id = requester_id
    )
  );

-- Terima permintaan: hanya penerima, dan hanya dari pending ke accepted.
-- Kolom lain tidak bisa diubah pengguna lewat API karena trigger di bawah.
drop policy if exists "teman jawab permintaan" on public.friendships;
create policy "teman jawab permintaan" on public.friendships
  for update using (auth.uid() = addressee_id and status = 'pending')
  with check (auth.uid() = addressee_id and status = 'accepted');

drop policy if exists "teman hapus milik sendiri" on public.friendships;
create policy "teman hapus milik sendiri" on public.friendships
  for delete using (auth.uid() = requester_id or auth.uid() = addressee_id);

-- Trigger: kunci kolom saat update. Hanya status boleh berubah,
-- dan hanya pending -> accepted oleh penerima.
create or replace function public.lock_friendship_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.requester_id is distinct from old.requester_id
     or new.addressee_id is distinct from old.addressee_id
     or new.created_at is distinct from old.created_at then
    raise exception 'Kolom pertemanan tidak bisa diubah.';
  end if;
  if not (old.status = 'pending' and new.status = 'accepted') then
    raise exception 'Status hanya bisa berubah dari pending ke accepted.';
  end if;
  return new;
end $$;

drop trigger if exists trg_lock_friendship_update on public.friendships;
create trigger trg_lock_friendship_update
  before update on public.friendships
  for each row execute function public.lock_friendship_update();

-- ---------- 2. Lokasi GPS ----------
create table if not exists public.locations (
  user_id uuid primary key references auth.users(id) on delete cascade,
  lat double precision check (lat is null or (lat >= -90 and lat <= 90)),
  lng double precision check (lng is null or (lng >= -180 and lng <= 180)),
  sharing boolean not null default false,
  updated_at timestamptz,
  -- Bila GPS mati, koordinat wajib kosong di database.
  check (sharing = true or (lat is null and lng is null)),
  -- Bila GPS menyala, koordinat wajib ada.
  check (sharing = false or (lat is not null and lng is not null)),
  -- updated_at tidak boleh jauh di masa depan (maks. 1 menit toleransi jam).
  check (updated_at is null or updated_at <= now() + interval '1 minute')
);
alter table public.locations enable row level security;

drop policy if exists "gps lihat milik sendiri" on public.locations;
create policy "gps lihat milik sendiri" on public.locations
  for select using (auth.uid() = user_id);

drop policy if exists "gps tulis milik sendiri" on public.locations;
create policy "gps tulis milik sendiri" on public.locations
  for insert with check (
    auth.uid() = user_id
    and (sharing = false or (lat is not null and lng is not null))
  );

drop policy if exists "gps ubah milik sendiri" on public.locations;
create policy "gps ubah milik sendiri" on public.locations
  for update using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and (sharing = false or (lat is not null and lng is not null))
  );

drop policy if exists "gps hapus milik sendiri" on public.locations;
create policy "gps hapus milik sendiri" on public.locations
  for delete using (auth.uid() = user_id);

-- Teman accepted DAN sharing=true saja yang bisa membaca.
drop policy if exists "gps teman accepted" on public.locations;
create policy "gps teman accepted" on public.locations
  for select using (
    sharing = true
    and updated_at is not null
    and updated_at > now() - interval '10 minutes'
    and updated_at <= now() + interval '1 minute'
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

-- Database lama yang sudah punya baris sharing=false dengan koordinat:
-- kosongkan koordinatnya sekarang.
update public.locations set lat = null, lng = null
where sharing = false and (lat is not null or lng is not null);

-- ---------- 3. Catatan migrasi ----------
-- File ini hanya menghapus kebijakan baca profil untuk pengguna biasa.
-- Kebijakan is_admin di tabel lain (guide_entries, posts) tidak diubah.
-- Panel admin di app.js sekarang memakai my_is_admin().
