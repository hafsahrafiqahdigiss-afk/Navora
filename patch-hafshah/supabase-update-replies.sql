-- ============================================================
-- NAVORA — tambahan (opsional): kolom parent_id untuk balasan komentar jurnal
-- Jalankan SEKALI di Supabase: menu SQL Editor > tempel isi ini > Run.
-- ============================================================

-- Kolom penanda komentar yang dibalas. Kosong = komentar biasa.
alter table public.comments
  add column if not exists parent_id uuid references public.comments(id) on delete cascade;

create index if not exists comments_parent_id_idx on public.comments(parent_id);
