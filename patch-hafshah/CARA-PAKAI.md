# Patch Hafshah — Cari Teman + GPS (sudah ditinjau ulang)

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

- Cari Teman: cari nama (sebagian) atau email persis lewat `search_profiles`.
  Kirim/terima/tolak/hapus teman.
- GPS: sakelar GPS saya. Bila mati, `lat/lng` menjadi NULL di database.
  Teman tidak melihat lokasi. GPS juga mati otomatis bila izin lokasi dicabut.
- Pin peta: pin oranye untuk teman, pin teal untuk saya.
- Tombol lokasi saya: terbang ke GPS saya bila GPS menyala.
- Cuaca live: tetap Open-Meteo. Tambahan timeout 12 detik agar API tidak menggantung.
- Lapisan topografi: sudah ada di repo Hafshah (`TILES.topo`). Patch ini tidak mengubahnya.

## Privasi (hasil tinjauan ulang)

- Email di `profiles` tidak bisa dibaca pengguna lain.
  Kebijakan baca semua profil dihapus. Hampir semua akses lewat fungsi RPC.
- Pencarian tidak pernah mengirim email orang lain ke browser.
  Email hanya cocok bila ditulis persis penuh.
- GPS teman hanya terbaca bila pertemanan `accepted` DAN `sharing=true`.
- Database menolak koordinat saat `sharing=false`, dan menolak
  baris `sharing=true` tanpa koordinat. Koordinat juga dibatasi
  ke rentang lintang/bujur yang benar.
- Update pertemanan dikunci trigger: hanya penerima yang bisa
  mengubah `pending` ke `accepted`. Kolom lain tidak bisa diubah.

## Syarat

- Pengguna harus masuk dengan akun Supabase.
- Nama tampil diambil dari metadata akun saat daftar, atau `Teman`.
