# Patch Hafshah — Cari Teman + GPS

Patch ini membawa fitur dari Navora (Next.js) ke aplikasi statis Hafshah (Supabase).

Isi folder:
- `navora-friends-gps.patch` — patch untuk repo Navora-Asean
- `app.js`, `index.html`, `styles.css` — file jadi, siap salin
- `supabase-update-friends.sql` — SQL untuk Supabase

## Cara pakai

1. Buka Supabase → SQL Editor.
2. Tempel isi `supabase-update-friends.sql`, lalu Run.
   SQL ini aman dijalankan ulang. SQL ini tidak menghapus data lama.
3. Terapkan patch ke repo Hafshah:
   `git apply navora-friends-gps.patch`
   atau salin `app.js`, `index.html`, `styles.css` ke root repo.
4. Commit dan push repo Hafshah.

## Yang berubah

- Cari Teman: cari nama/email dari `profiles`, kirim/terima/tolak/hapus teman.
- GPS: sakelar GPS saya. Bila mati, `lat/lng` menjadi NULL. Teman tidak melihat lokasi.
- Pin peta: pin oranye untuk teman, pin teal untuk saya.
- Tombol lokasi saya: terbang ke GPS saya bila GPS menyala.
- Cuaca live: tetap Open-Meteo. Tambahan timeout 12 detik agar API tidak menggantung.
- Lapisan topografi: sudah ada di repo Hafshah (`TILES.topo`). Patch ini tidak mengubahnya.

## Syarat

- Pengguna harus masuk dengan akun Supabase.
- Alamat email harus cocok dengan baris di `public.profiles`.
