/* ===== NAVORA — Travel App logic ===== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ============================================================
   BAHASA (ID / EN)
   ============================================================ */
const I18N = {
  id: {
    'nav.map': 'Peta', 'nav.explore': 'Eksplorasi', 'nav.journal': 'Jurnal',
    'nav.checkpoint': 'Checkpoint', 'nav.profile': 'Profil',
    'splash.login': 'Masuk', 'splash.register': 'Daftar',
    'splash.guest': 'atau lanjut sebagai Tamu <span>→</span>',
    'auth.signin': 'Masuk', 'auth.signup': 'Daftar',
    'auth.signinTitle': 'Selamat datang kembali', 'auth.signupTitle': 'Buat akun baru',
    'auth.signinSub': 'Masuk untuk melanjutkan perjalananmu di NAVORA.',
    'auth.signupSub': 'Daftar gratis untuk menyimpan destinasi dan catatan perjalananmu.',
    'auth.name': 'Nama Lengkap', 'auth.email': 'Email / Username', 'auth.pass': 'Kata Sandi',
    'auth.registerBtn': 'Daftar Sekarang', 'auth.logout': 'Keluar',
    'auth.errFields': 'Semua kolom wajib diisi. Nama, email/username, dan kata sandi tidak boleh kosong.',
    'auth.errDup': 'Email/username ini sudah terdaftar. Silakan masuk.',
    'auth.errBad': 'Akun belum terdaftar atau kata sandi salah. Silakan daftar terlebih dahulu.',
    'auth.okRegister': 'Akun berhasil dibuat. Kamu sudah masuk.',
    'auth.welcome': 'Selamat datang, {n}',
    'search.ph': 'Cari negara atau destinasi...',
    'exs.ph': 'Cari budaya, wisata, kuliner, kota… mis. \u201Cbudaya dan wisata di kuala lumpur\u201D',
    'exs.hint': 'Satu pencarian untuk semua negara: budaya, wisata, kuliner, bahasa, dan oleh-oleh.',
    'exs.results': 'Hasil pencarian', 'exs.showing': '{n} hasil untuk \u201C{q}\u201D',
    'exs.empty': 'Tidak ada hasil untuk \u201C{q}\u201D.',
    'exs.try': 'Coba kata lain, misalnya \u201CBali\u201D, \u201CAngkor\u201D, atau \u201Ckuliner Thailand\u201D.',
    'exs.country': 'Negara', 'exs.region': 'Wilayah & Budaya',
    'exs.kuliner': 'Kuliner', 'exs.budaya': 'Budaya & Adat', 'exs.bahasa': 'Bahasa', 'exs.oleh': 'Oleh-oleh',
    'exs.detail': 'Lihat detail', 'exs.clear': 'Bersihkan',
    'exs.chipBudaya': 'Budaya', 'exs.chipKuliner': 'Kuliner', 'exs.chipBahasa': 'Bahasa daerah', 'exs.chipOleh': 'Oleh-oleh khas',
    'exs.chipFakta': 'Fakta menarik', 'exs.chipCur': 'Mata uang',
    'chip.all': 'Semua', 'chip.country': 'Negara', 'chip.city': 'Kota', 'chip.dest': 'Destinasi',
    'exp.eyebrow': 'Eksplorasi', 'exp.title': 'Jelajahi ASEAN',
    'exp.tabCulture': 'Budaya', 'exp.tabFlights': 'Pesawat', 'exp.tabHotels': 'Hotel', 'exp.tabWeather': 'Cuaca',
    'flights.panelHint': 'Pilih bandara ASEAN untuk melihat info keberangkatan hari ini di dalam NAVORA. Tidak ada tautan ke situs luar. Data nyata diambil dari API yang sudah ada (AeroDataBox bila kuncinya aktif, atau planedata.io); bandara yang belum terpantau memakai jadwal perkiraan berlabel jelas. Diperbarui tiap 60 detik.',
    'hotels.panelHint': 'Cari hotel di semua negara dan kota ASEAN, lalu tekan Chat Hotel untuk chat langsung dengan admin hotel di dalam NAVORA. Tidak perlu membuka Traveloka atau situs pesan luar lain.',
    'wx.aseanTitle': 'Cuaca ASEAN Hari Ini', 'wx.aseanSub': 'Data nyata', 'wx.aseanHint': 'Suhu, peluang hujan, dan waktu lokal tiap negara diambil langsung dari layanan cuaca Open-Meteo. Ketuk negara untuk melihat ramalan per jam dan 7 hari.',
    'feature.pill': 'Populer minggu ini', 'feature.title': 'Phuket, Thailand',
    'feature.desc': 'Pantai putih, air biru, dan pulau-pulau kecil.',
    'feature.hint': 'Foto berganti sendiri ke negara lain. Ketuk titik untuk pilih.',
    'wc.title': 'Waktu di ASEAN', 'wc.note': 'Waktu setempat',
    'common.save': 'Simpan', 'common.cancel': 'Batal',
    'cp.addItem': 'Tambah item checklist', 'cp.addNote': 'Catatan baru',
    'cp.notes': 'Travel Notes',
    'cp.hint': 'Ketuk pensil untuk mengubah. Semua data tersimpan di perangkat ini.',
    'cp.newNote': 'Catatan baru', 'cp.editNote': 'Ubah catatan',
    'cp.newItem': 'Item checklist baru', 'cp.editItem': 'Ubah item checklist',
    'cp.editTrip': 'Ubah detail trip',
    'cp.noteTitle': 'Judul', 'cp.noteBody': 'Isi catatan', 'cp.noteTag': 'Label',
    'cp.itemName': 'Nama item', 'cp.tripTitleLabel': 'Nama trip', 'cp.tripDateLabel': 'Tanggal',
    'cp.emptyNote': 'Isi judul atau catatan dulu.',
    'cp.emptyItem': 'Nama item tidak boleh kosong.',
    'cp.noNotes': 'Belum ada catatan. Ketuk “Catatan baru” untuk mulai.',
    'cp.saved': 'Catatan disimpan', 'cp.deleted': 'Catatan dihapus',
    'cp.itemAdded': 'Item ditambahkan', 'cp.itemDeleted': 'Item dihapus',
    'cp.tripSaved': 'Detail trip disimpan', 'cp.edit': 'Ubah', 'cp.delete': 'Hapus',
    'cp.pickFlag': 'Pilih negara tujuan', 'cp.pickFlagSub': 'Bendera di kartu trip ikut negara ASEAN yang kamu pilih.',
    'cp.flagSaved': 'Bendera trip diganti', 'cp.tripTo': 'Trip ke {c}',
    'quick.translator': 'Penerjemah Offline', 'quick.translatorSub': 'Indonesia, Inggris + 9 bahasa ASEAN',
    'quick.weather': 'Cuaca', 'quick.weatherSub': 'Bangkok 32°C, Cerah',
    'exp.dest': 'Destinasi Pilihan', 'exp.cities': 'Kota Populer',
    'exp.clear': 'Cuaca cerah', 'exp.countries': 'negara',
    'jurnal.sub': 'Real Stories, Real Destinations.',
    'jurnal.you': 'Untuk Anda', 'jurnal.follow': 'Mengikuti', 'jurnal.new': 'Terbaru',
    'jr.new': 'Unggah', 'jr.title': 'Unggah foto / video', 'jr.file': 'Foto atau video',
    'jr.caption': 'Deskripsi', 'jr.upload': 'Unggah',
    'jr.uploading': 'Mengunggah...', 'jr.posted': 'Postingan diunggah',
    'jr.failed': 'Gagal. Coba lagi.', 'jr.pickFile': 'Pilih foto atau video dulu.',
    'jr.guest': 'Tamu', 'jr.tooBig': 'File terlalu besar. Maksimal 50 MB.',
    'jr.offline': 'Penyimpanan online belum tersambung.',
    'jr.empty': 'Belum ada postingan. Ketuk Unggah untuk mulai.',
    'jr.comments': 'Komentar', 'jr.writeComment': 'Tulis komentar...', 'jr.send': 'Kirim',
    'jr.noComments': 'Belum ada komentar.', 'jr.deleted': 'Postingan dihapus',
    'jr.reply': 'Balas', 'jr.replying': 'Membalas', 'jr.replyCancel': 'Batal membalas',
    'jr.like': 'Suka', 'jr.unlike': 'Batal suka', 'jr.edit': 'Edit', 'jr.save': 'Simpan',
    'jr.cancel': 'Batal', 'jr.confirmDelCmt': 'Hapus komentar ini?', 'jr.edited': 'diedit',
    'jr.replies': 'Lihat {n} balasan', 'jr.hideReplies': 'Sembunyikan balasan',
    'common.toTop': 'Kembali ke atas',
    'jr.delete': 'Hapus postingan', 'jr.confirmDel': 'Hapus postingan ini?',
    'jr.delFail': 'Kamu tidak bisa menghapus postingan ini.',
    'jr.share': 'Bagikan', 'jr.linkCopied': 'Tautan disalin',
    'jr.loading': 'Memuat jurnal...',
    'jr.mustTag': 'Wajib tulis tagar negara, contoh: #Singapura',
    'jr.tagHint': 'Wajib ada tagar negara, contoh #Indonesia. Postingan masuk ke Jurnal dan hanya ke Jurnal Traveler negara itu.',
    'jr.tagFor': 'Postingan hanya dengan tagar #{tag}',
    'jr.emptyCountry': 'Belum ada postingan dengan tagar #{tag}. Ketuk Unggah untuk mulai.',
    'gd.adminFood': 'Kuliner dari admin', 'gd.adminTradition': 'Tradisi dari admin',
    'gd.adminGift': 'Oleh-oleh rekomendasi', 'gd.adminLang': 'Belajar bahasa',
    'gd.listen': 'Dengarkan', 'gd.listenTip': 'Teks dan suara. Ketuk Dengarkan untuk belajar cara mengucapkannya.',
    'gd.audioFail': 'Audio tidak bisa diputar.',
    'gd.voiceMissing': 'Suara bahasa ini belum ada di perangkat. Coba unggah audio lewat panel admin.',
    'cp.eyebrow': 'Checkpoint', 'cp.title': 'Travel Notes',
    'cp.trip': 'Trip ke Thailand', 'cp.date': '12 – 18 Mei 2025', 'cp.prep': 'Persiapan',
    'cp.item1': 'Passport', 'cp.item2': 'Tiket Pesawat', 'cp.item3': 'Hotel',
    'cp.item4': 'Asuransi Perjalanan', 'cp.item5': 'Rencana Destinasi', 'cp.item6': 'Uang Tunai & Kartu',
    'cp.detail': 'Lihat Detail <span>→</span>', 'cp.list': 'Checklist Persiapan',
    'cp.done': '{a} / {b} Selesai',
    'cp.note1tag': 'Catatan', 'cp.note1title': 'Kuliner wajib di Bangkok',
    'cp.note1text': 'Pad Thai di Yaowarat, mango sticky rice, dan boat noodles.',
    'cp.note2tag': 'Pengingat', 'cp.note2title': 'Check-in 2 jam sebelum',
    'cp.note2text': 'Penerbangan CGK → BKK, 12 Mei pukul 08.20.',
    'profil.title': 'Pengaturan', 'set.account': 'Akun & Keamanan', 'set.lang': 'Bahasa',
    'set.appearance': 'Tampilan', 'set.dark': 'Mode Gelap', 'set.notif': 'Notifikasi',
    'set.data': 'Data & Penyimpanan', 'set.help': 'Bantuan & Dukungan', 'set.about': 'Tentang NAVORA',
    'profil.logout': 'Keluar dari Akun', 'profil.version': 'NAVORA v1.0 — Travel with Confidence',
    'lang.desc': 'Pilih bahasa tampilan aplikasi.', 'lang.current': 'Indonesia', 'common.close': 'Tutup',
    'detail.overview': 'Overview', 'detail.facts': 'Fakta Menarik', 'detail.regions': 'Jurnal & Budaya', 'detail.culture': 'Budaya & Kuliner',
    'detail.localCulture': 'Budaya khas {c}',
    'stat.capital': 'Ibu Kota', 'stat.pop': 'Populasi', 'stat.area': 'Luas Wilayah',
    'detail.about': 'Tentang', 'detail.more': 'Selengkapnya <span>→</span>',
    'detail.weatherNow': 'Cuaca Saat Ini', 'w.humidity': 'Kelembapan', 'w.localtime': 'Waktu lokal',
    'detail.plan': 'Rencanakan Perjalanan',
    'wz.tab': 'Tempat Wisata', 'wz.title': 'Tempat Wisata', 'wz.fact': 'Fakta Wisata',
    'wz.save': 'Simpan tempat', 'wz.unsave': 'Hapus simpanan', 'wz.savedToast': 'Tempat disimpan', 'wz.unsavedToast': 'Tempat dihapus dari simpanan',
    'wz.locBtn': 'Lihat lokasi', 'wz.locTitle': 'Lokasi Rinci', 'wz.locCountry': 'Negara', 'wz.locArea': 'Kota / Wilayah', 'wz.locDesc': 'Keterangan lokasi',
    'wz.locNote': 'Lokasi ditampilkan sebagai keterangan rinci, tanpa peta, karena peta tidak bisa diperbesar sampai titik tempat ini.',
    'wz.photoNone': 'Belum ada foto.', 'wz.none': 'Belum ada tempat wisata untuk negara ini.', 'wz.change': 'Ganti Foto', 'wz.upload': 'Upload Foto', 'wz.reset': 'Hapus Foto',
    'wz.photoSaved': 'Foto disimpan', 'wz.photoRemoved': 'Foto dihapus', 'wz.photoErr': 'Foto gagal disimpan. Pakai foto lebih kecil.',
    'wz.regionPhoto': 'Foto wilayah', 'wz.countryPhoto': 'Foto negara',
    'flights.title': 'Cek Keberangkatan Pesawat', 'flights.open': 'Cek Jadwal Keberangkatan Pesawat',
    'flights.notSet': 'Info keberangkatan belum tersedia untuk bandara ini.',
    'flights.defaultNote': 'Semua info keberangkatan tampil di dalam NAVORA. Tidak ada tautan ke FlightRadar24 atau situs luar lain.',
    'flights.setTitle': 'Atur Link Penerbangan (Admin)', 'flights.url': 'URL situs/aplikasi cek penerbangan', 'flights.label': 'Nama singkat (opsional)',
    'flights.save': 'Simpan Link', 'flights.clear': 'Hapus Link', 'flights.saved': 'Link disimpan', 'flights.cleared': 'Link dihapus',
    'flights.errUrl': 'URL harus diawali http:// atau https://',
    'flights.howTitle': 'Cara Menggunakan Fitur Cek Penerbangan',
    'flights.how': '1. Pilih bandara ASEAN di daftar.\n2. Info keberangkatan hari ini tampil di dalam NAVORA: waktu, nomor penerbangan, kota tujuan, dan status (tepat waktu, boarding, ditunda, berangkat).\n3. Ketuk baris penerbangan untuk melihat info rinci.\n4. Pakai kotak cari untuk menemukan nomor penerbangan tertentu. Data diperbarui tiap 60 detik.',
    'flights.adminOnly': 'Hanya Admin yang bisa mengatur link ini.',
    'flights.about': 'Papan keberangkatan ini dibuat di NAVORA khusus bandara ASEAN: tampilkan penerbangan keberangkatan hari ini dari bandara pilihan, lengkap dengan nomor penerbangan, kota tujuan, dan status.',
    'flights.liveNote': 'Data nyata: keberangkatan hari ini dari {p}. Tabel berganti otomatis mengikuti jadwal nyata.',
    'flights.genNote': 'Data nyata untuk bandara ini belum tersedia. Menampilkan jadwal perkiraan buatan NAVORA yang berganti tiap hari.',
    'flights.loading': 'Memuat data keberangkatan nyata...',
    'flights.openExt': 'Buka papan keberangkatan luar (opsional)',
    'flights.pickAirport': 'Pilih bandara',
    'flights.searchPh': 'Cari nomor penerbangan, mis. GA-402',
    'flights.depToday': 'Keberangkatan hari ini',
    'flights.updated': 'Diperbarui',
    'flights.colTime': 'Waktu', 'flights.colFlight': 'Penerbangan', 'flights.colDest': 'Ke', 'flights.colStatus': 'Status',
    'flights.noFlights': 'Belum ada penerbangan terjadwal dari bandara ini hari ini.',
    'flights.st.onTime': 'Tiba tepat waktu', 'flights.st.boarding': 'Boarding', 'flights.st.delayed': 'Ditunda', 'flights.st.departed': 'Berangkat', 'flights.st.ontime': 'Tepat waktu', 'flights.st.scheduled': 'Terjadwal', 'flights.st.cancelled': 'Dibatalkan', 'flights.st.finalCall': 'Panggilan akhir',
    'hotels.title': 'Rekomendasi Hotel', 'hotels.sub': 'Hotel di semua negara dan kota ASEAN',
    'hotels.allCountries': 'Semua negara', 'hotels.searchPh': 'Cari hotel atau kota...',
    'hotels.count': 'hotel', 'hotels.noResults': 'Tidak ada hotel yang cocok. Coba kata lain.',
    'hotels.tier.mewah': 'Mewah', 'hotels.tier.sedang': 'Sedang', 'hotels.tier.hemat': 'Hemat',
    'hotels.amenities': 'Fasilitas', 'hotels.location': 'Lokasi', 'hotels.book': 'Chat Hotel', 'hotels.notSet': 'Chat hotel belum tersedia. Coba lagi nanti.',
    'hotels.note': 'Tekan Chat Hotel untuk chat langsung dengan admin hotel/penginapan ini di dalam NAVORA. Tidak membuka Traveloka atau situs luar lain.',
    'hotels.adminUrl': 'URL link pesan hotel (berlaku untuk semua hotel)', 'hotels.adminLabel': 'Nama singkat (opsional)',
    'hotels.adminSave': 'Simpan Link Hotel', 'hotels.adminClear': 'Hapus Link Hotel', 'hotels.saved': 'Link hotel disimpan', 'hotels.cleared': 'Link hotel dihapus',
    'hotels.addBtn': 'Tambah Hotel (Admin)', 'hotels.editBtn': 'Edit Info', 'hotels.delBtn': 'Hapus',
    'hotels.editTitle': 'Edit Info Hotel (Admin)', 'hotels.addTitle': 'Tambah Hotel Baru (Admin)',
    'hotels.fName': 'Nama hotel', 'hotels.fCity': 'Kota / wilayah', 'hotels.fCountry': 'Negara', 'hotels.fTier': 'Kelas hotel',
    'hotels.fDesc': 'Deskripsi singkat', 'hotels.fAmen': 'Fasilitas', 'hotels.saveInfo': 'Simpan Info Hotel', 'hotels.cancel': 'Batal',
    'hotels.errName': 'Nama hotel wajib diisi.', 'hotels.infoSaved': 'Info hotel disimpan', 'hotels.infoDeleted': 'Hotel dihapus',
    'hotels.adminOnly': 'Hanya Admin yang bisa mengubah atau menambah info hotel.',
    'hotels.chatTitle': 'Chat dengan admin hotel', 'hotels.chatSub': 'Tanya kamar, harga, dan ketersediaan. Balasan tampil di sini.',
    'hotels.chatAdmin': 'Admin hotel', 'hotels.chatYou': 'Kamu', 'hotels.chatPh': 'Tulis pesan untuk admin hotel...',
    'hotels.chatSend': 'Kirim', 'hotels.chatNeedLogin': 'Masuk dulu untuk chat.', 'hotels.chatEmpty': 'Belum ada pesan. Tanya ketersediaan kamar di sini.',
    'hotels.chatReply': 'Terima kasih sudah menghubungi {h}. Kamar tersedia untuk tanggal yang kamu inginkan. Silakan kirim tanggal check-in, jumlah tamu, dan kebutuhan khusus, lalu kami bantu proses pesan kamarmu di sini. — Admin {h}',
    'hotels.chatGot': 'Pesanmu sudah kami terima.', 'hotels.chatInbox': 'Chat hotel masuk', 'hotels.chatNone': 'Belum ada chat hotel.',
    'hotels.chatMark': 'Tandai selesai', 'hotels.chatDone': 'Selesai', 'hotels.chatReplyPh': 'Balas sebagai admin hotel...',
    'flights.detailTitle': 'Info penerbangan', 'flights.gate': 'Gerbang', 'flights.terminal': 'Terminal',
    'flights.delayNote': 'Ada keterlambatan pada penerbangan ini. Cek info terbaru sebelum berangkat ke bandara.',
    'flights.ontimeNote': 'Penerbangan ini berstatus tepat waktu. Datang lebih awal tetap disarankan.',
    'gd.regions': 'Jurnal & Budaya',
    'rg.all': 'Semua', 'rg.wilayah': 'Wilayah', 'rg.journal': 'Jurnal Traveler', 'rg.culture': 'Budaya & Kuliner', 'rg.wisata': 'Tempat Wisata',
    'rg.searchPh': 'Cari wilayah, makanan, tradisi...',
    'rg.openAll': 'Buka semua', 'rg.closeAll': 'Tutup semua',
    'rg.items': 'item', 'rg.noResult': 'Tidak ada wilayah yang cocok. Coba kata lain.',
    'gd.entry': 'Ensiklopedia ASEAN',
    'gd.entrySub': 'Fakta negara, provinsi, kuliner, budaya, dan mata uang',
    'gd.title': 'Ensiklopedia ASEAN',
    'gd.tabCountry': 'Negara', 'gd.tabMoney': 'Mata Uang',
    'gd.fact': 'Fakta Negara', 'gd.cityFact': 'Fakta Kota & Provinsi',
    'gd.lang': 'Bahasa', 'gd.currency': 'Mata Uang',
    'gd.food': 'Makanan khas', 'gd.culture': 'Tradisi & budaya',
    'gd.gift': 'Oleh-oleh', 'gd.localLang': 'Bahasa daerah',
    'gd.note': 'Catatan', 'gd.dataNote': 'Isi ensiklopedia dalam Bahasa Indonesia.',
    'gd.code': 'Kode ISO', 'gd.symbol': 'Simbol',
    'gd.crossFacts': 'Fakta lintas mata uang',
    'w.title': 'Cuaca', 'w.feels': 'Terasa', 'w.rain': 'Hujan', 'w.wind': 'Angin',
    'w.hourly': 'Per Jam', 'w.daily': 'Harian', 'w.weekly': 'Mingguan',
    'w.alert': 'Peringatan Bencana Alam', 'w.alertSub': 'Tidak ada peringatan aktif',
    'w.source': 'Sumber: Open-Meteo · Sunrise-Sunset.org', 'w.updated': 'Diperbarui', 'w.sunrise': 'Matahari terbit', 'w.sunset': 'Matahari terbenam',
    'sync.title': 'Budaya Langsung', 'sync.hint': 'Ringkasan budaya, warisan UNESCO, data negara (World Bank), dan hari libur nasional (Nager.Date).',
    'sync.langs': 'Bahasa resmi', 'sync.currency': 'Mata uang', 'sync.read': 'Baca di Wikipedia',
    'sync.source': 'Sumber: Wikipedia · UNESCO · World Bank · Nager.Date', 'sync.empty': 'Data budaya belum tersedia. Jalankan sinkronisasi dulu.',
    'sync.updated': 'Sinkron', 'sync.photo': 'Foto: Wikimedia Commons',
    'sync.unesco': 'Warisan UNESCO', 'sync.worldbank': 'Data negara (World Bank)',
    'sync.pop': 'Penduduk', 'sync.gdp': 'PDB', 'sync.gdppc': 'PDB per kapita', 'sync.life': 'Harapan hidup', 'sync.net': 'Pengguna internet',
    'sync.holidays': 'Hari libur nasional', 'sync.nagerNote': 'Nager.Date tersedia untuk Indonesia, Vietnam, Singapura, Filipina, dan Kamboja.',
    'sync.unsupported': 'Data hari libur Nager.Date belum tersedia untuk negara ini.', 'sync.lastSync': 'Sinkron terakhir',
    'tr.online': 'Terjemahan online: Azure AI Translator', 'tr.offlineMode': 'Kamus offline (terjemahan online belum aktif).', 'tr.translating': 'Menerjemahkan…',
    'tr.cache': 'Terjemahan dari data sinkron (Azure/MyMemory).', 'tr.mymemory': 'Terjemahan online: MyMemory.',
    'hotels.syncNote': 'Hotel tambahan diambil dari OpenStreetMap (© kontributor OpenStreetMap, ODbL). Perubahan admin tetap diutamakan.',
    'wx.clear': 'Cerah', 'wx.cloudy': 'Berawan', 'wx.lightRain': 'Hujan ringan', 'wx.rain': 'Hujan',
    'wx.partly': 'Berawan sebagian', 'wx.drizzle': 'Gerimis', 'wx.storm': 'Hujan badai', 'wx.fog': 'Berkabut',
    'wx.offline': 'Cuaca langsung belum termuat. Memakai angka contoh.',
    'tr.title': 'Penerjemah Offline', 'tr.langId': 'Indonesia', 'tr.langEn': 'Inggris',
    'tr.button': 'Terjemahkan', 'tr.phrases': 'Frasa Populer untuk Traveler',
    'tr.empty': 'Tulis teks untuk diterjemahkan.',
    'tr.to': 'Terjemahkan ke', 'tr.notFound': 'Kata atau frasa ini belum ada di kamus offline.',
    'tr.voiceMissing': 'Suara bahasa ini belum ada di perangkat. Coba buka dengan Chrome atau Edge.',
    'tr.offline': 'Jalan tanpa internet.',
    'clock.local': 'Lokal', 'clock.now': 'Kini',
    'toast.noNotif': 'Tidak ada notifikasi baru',
    'toast.locate': 'Peta diarahkan ke {x}',
    'toast.allDest': 'Semua destinasi ASEAN',
    'toast.showing': 'Menampilkan {x}',
    'toast.simpleMap': 'Tampilan peta sederhana',
    'toast.stdMap': 'Tampilan peta standar',
    'toast.filterSoon': 'Filter destinasi segera hadir',
    'toast.guideSoon': 'Panduan lengkap segera hadir',
    'toast.planOpen': 'Rencana perjalanan dibuka',
    'toast.tripDetail': 'Detail trip: 12 – 18 Mei 2025, Bangkok',
    'toast.newNote': 'Catatan baru segera hadir',
    'toast.saved': 'Destinasi disimpan', 'toast.unsaved': 'Simpanan dihapus',
    'saved.title': 'Destinasi Tersimpan', 'saved.count': '{n} tersimpan', 'saved.empty': 'Belum ada destinasi tersimpan. Simpan negara dari peta atau halaman detail, lalu tulis catatanmu di sini.',
    'saved.open': 'Buka detail', 'saved.remove': 'Hapus simpanan',
    'note.open': 'Catatan destinasi', 'note.sub': 'Tips kunjungan, jam buka, budget, atau catatan pribadi.',
    'note.label': 'Tulis catatan', 'note.save': 'Tambah catatan', 'note.saveEdit': 'Simpan perubahan',
    'note.empty': 'Belum ada catatan untuk destinasi ini.', 'note.edit': 'Ubah', 'note.delete': 'Hapus',
    'note.added': 'Catatan ditambahkan', 'note.updated': 'Catatan diperbarui', 'note.deleted': 'Catatan dihapus',
    'note.needText': 'Tulis isi catatan dulu.',
    'save.dest': 'Simpan destinasi', 'save.saved': 'Tersimpan',
    'lw.localTime': 'Waktu lokal', 'lw.weather': 'Cuaca', 'lw.loading': 'Memuat cuaca…',
    'lw.offline': 'Cuaca langsung belum termuat — menampilkan suhu contoh. Jam tetap berjalan.',
    'lw.indonesiaNote': 'Indonesia punya 3 zona waktu. Jam di sini memakai WIB (Jakarta). WITA = WIB+1, WIT = WIB+2.',
    'toast.storySaved': 'Cerita disimpan',
    'toast.linkCopied': 'Tautan cerita disalin',
    'toast.noStory': 'Belum ada cerita di tab ini.',
    'toast.langChanged': 'Bahasa tampilan diubah',
    'toast.darkOn': 'Mode gelap aktif', 'toast.darkOff': 'Mode terang aktif',
    'toast.signedOut': 'Anda sudah keluar',
    'toast.copied': 'Teks disalin', 'toast.copyFail': 'Tidak dapat menyalin teks',
    'toast.noVoice': 'Suara tidak tersedia di perangkat ini',
    'toast.translated': 'Teks diterjemahkan', 'toast.phraseDone': 'Frasa diterjemahkan',
    'toast.soonTpl': '{x} segera hadir',
    'toast.emptyResult': 'Tidak ada hasil untuk “{q}”.',
  },
  en: {
    'nav.map': 'Map', 'nav.explore': 'Explore', 'nav.journal': 'Journal',
    'nav.checkpoint': 'Checkpoint', 'nav.profile': 'Profile',
    'splash.login': 'Sign in', 'splash.register': 'Sign up',
    'splash.guest': 'or continue as a Guest <span>→</span>',
    'auth.signin': 'Sign in', 'auth.signup': 'Sign up',
    'auth.signinTitle': 'Welcome back', 'auth.signupTitle': 'Create a new account',
    'auth.signinSub': 'Sign in to continue your trip in NAVORA.',
    'auth.signupSub': 'Register free to save destinations and trip notes.',
    'auth.name': 'Full name', 'auth.email': 'Email / Username', 'auth.pass': 'Password',
    'auth.registerBtn': 'Sign up now', 'auth.logout': 'Sign out',
    'auth.errFields': 'All fields are required. Name, email/username and password cannot be empty.',
    'auth.errDup': 'This email/username is already registered. Please sign in.',
    'auth.errBad': 'Account not registered or password is wrong. Please register first.',
    'auth.okRegister': 'Account created. You are signed in.',
    'auth.welcome': 'Welcome, {n}',
    'search.ph': 'Search country or destination...',
    'exs.ph': 'Search culture, sights, food, cities\u2026 e.g. \u201Cculture and sights in Kuala Lumpur\u201D',
    'exs.hint': 'One search for every country: culture, sights, food, language and souvenirs.',
    'exs.results': 'Search results', 'exs.showing': '{n} results for \u201C{q}\u201D',
    'exs.empty': 'No results for \u201C{q}\u201D.',
    'exs.try': 'Try other words, e.g. \u201CBali\u201D, \u201CAngkor\u201D, or \u201CThai food\u201D.',
    'exs.country': 'Country', 'exs.region': 'Region & Culture',
    'exs.kuliner': 'Food', 'exs.budaya': 'Culture & Traditions', 'exs.bahasa': 'Language', 'exs.oleh': 'Souvenirs',
    'exs.detail': 'View details', 'exs.clear': 'Clear',
    'exs.chipBudaya': 'Culture', 'exs.chipKuliner': 'Food', 'exs.chipBahasa': 'Local languages', 'exs.chipOleh': 'Souvenirs',
    'exs.chipFakta': 'Fun facts', 'exs.chipCur': 'Currency',
    'chip.all': 'All', 'chip.country': 'Countries', 'chip.city': 'Cities', 'chip.dest': 'Places',
    'exp.eyebrow': 'Explore', 'exp.title': 'Explore ASEAN',
    'exp.tabCulture': 'Culture', 'exp.tabFlights': 'Flights', 'exp.tabHotels': 'Hotels', 'exp.tabWeather': 'Weather',
    'flights.panelHint': "Pick an ASEAN airport to see today's departures. Real data updates by itself every day and every 60 seconds; airports not yet tracked use a clearly labelled estimated schedule.",
    'hotels.panelHint': 'Find hotels across every ASEAN country and city, then tap Book Hotel. Hotel info and booking link are managed by the admin.',
    'wx.aseanTitle': 'ASEAN Weather Today', 'wx.aseanSub': 'Live data', 'wx.aseanHint': 'Temperature, rain chance and local time for each country come straight from Open-Meteo. Tap a country to see the hourly and 7-day forecast.',
    'feature.pill': 'Popular this week', 'feature.title': 'Phuket, Thailand',
    'feature.desc': 'White beaches, blue water and small islands.',
    'feature.hint': 'The photo changes to another country. Tap a dot to pick one.',
    'wc.title': 'Time in ASEAN', 'wc.note': 'Local time',
    'common.save': 'Save', 'common.cancel': 'Cancel',
    'cp.addItem': 'Add checklist item', 'cp.addNote': 'New note',
    'cp.notes': 'Travel Notes',
    'cp.hint': 'Tap the pencil to edit. All data is saved on this device.',
    'cp.newNote': 'New note', 'cp.editNote': 'Edit note',
    'cp.newItem': 'New checklist item', 'cp.editItem': 'Edit checklist item',
    'cp.editTrip': 'Edit trip details',
    'cp.noteTitle': 'Title', 'cp.noteBody': 'Note', 'cp.noteTag': 'Label',
    'cp.itemName': 'Item name', 'cp.tripTitleLabel': 'Trip name', 'cp.tripDateLabel': 'Dates',
    'cp.emptyNote': 'Add a title or a note first.',
    'cp.emptyItem': 'The item name cannot be empty.',
    'cp.noNotes': 'No notes yet. Tap “New note” to start.',
    'cp.saved': 'Note saved', 'cp.deleted': 'Note deleted',
    'cp.itemAdded': 'Item added', 'cp.itemDeleted': 'Item deleted',
    'cp.tripSaved': 'Trip details saved', 'cp.edit': 'Edit', 'cp.delete': 'Delete',
    'cp.pickFlag': 'Choose destination', 'cp.pickFlagSub': 'The trip card flag follows the ASEAN country you pick.',
    'cp.flagSaved': 'Trip flag changed', 'cp.tripTo': 'Trip to {c}',
    'quick.translator': 'Offline Translator', 'quick.translatorSub': 'Indonesian, English + 9 ASEAN languages',
    'quick.weather': 'Weather', 'quick.weatherSub': 'Bangkok 32°C, Sunny',
    'exp.dest': 'Featured Places', 'exp.cities': 'Popular Cities',
    'exp.clear': 'Clear weather', 'exp.countries': 'countries',
    'jurnal.sub': 'Real Stories, Real Destinations.',
    'jurnal.you': 'For You', 'jurnal.follow': 'Following', 'jurnal.new': 'Latest',
    'jr.new': 'Upload', 'jr.title': 'Upload photo / video', 'jr.file': 'Photo or video',
    'jr.caption': 'Description', 'jr.upload': 'Upload',
    'jr.uploading': 'Uploading...', 'jr.posted': 'Post uploaded',
    'jr.failed': 'Failed. Try again.', 'jr.pickFile': 'Choose a photo or video first.',
    'jr.guest': 'Guest', 'jr.tooBig': 'File is too big. Maximum 50 MB.',
    'jr.offline': 'Online storage is not connected yet.',
    'jr.empty': 'No posts yet. Tap Upload to start.',
    'jr.comments': 'Comments', 'jr.writeComment': 'Write a comment...', 'jr.send': 'Send',
    'jr.noComments': 'No comments yet.', 'jr.deleted': 'Post deleted',
    'jr.reply': 'Reply', 'jr.replying': 'Replying to', 'jr.replyCancel': 'Cancel reply',
    'jr.like': 'Like', 'jr.unlike': 'Unlike', 'jr.edit': 'Edit', 'jr.save': 'Save',
    'jr.cancel': 'Cancel', 'jr.confirmDelCmt': 'Delete this comment?', 'jr.edited': 'edited',
    'jr.replies': 'View {n} replies', 'jr.hideReplies': 'Hide replies',
    'common.toTop': 'Back to top',
    'jr.delete': 'Delete post', 'jr.confirmDel': 'Delete this post?',
    'jr.delFail': 'You cannot delete this post.',
    'jr.share': 'Share', 'jr.linkCopied': 'Link copied',
    'jr.loading': 'Loading journal...',
    'jr.mustTag': 'Country hashtag is required, e.g. #Singapore',
    'jr.tagHint': 'Must include a country hashtag, e.g. #Indonesia. The post goes to Journal and only to that country’s Traveler Journal.',
    'jr.tagFor': 'Posts with hashtag #{tag} only',
    'jr.emptyCountry': 'No posts with hashtag #{tag} yet. Tap Upload to start.',
    'gd.adminFood': 'Food from admin', 'gd.adminTradition': 'Traditions from admin',
    'gd.adminGift': 'Recommended souvenirs', 'gd.adminLang': 'Learn the language',
    'gd.listen': 'Listen', 'gd.listenTip': 'Text and audio. Tap Listen to learn how to say it.',
    'gd.audioFail': 'Cannot play the audio.',
    'gd.voiceMissing': 'This language voice is not on this device yet. Try uploading audio in the admin panel.',
    'cp.eyebrow': 'Checkpoint', 'cp.title': 'Travel Notes',
    'cp.trip': 'Trip to Thailand', 'cp.date': '12 – 18 May 2025', 'cp.prep': 'Preparation',
    'cp.item1': 'Passport', 'cp.item2': 'Flight Ticket', 'cp.item3': 'Hotel',
    'cp.item4': 'Travel Insurance', 'cp.item5': 'Destination Plan', 'cp.item6': 'Cash & Cards',
    'cp.detail': 'See Details <span>→</span>', 'cp.list': 'Preparation Checklist',
    'cp.done': '{a} / {b} done',
    'cp.note1tag': 'Note', 'cp.note1title': 'Must-try food in Bangkok',
    'cp.note1text': 'Pad Thai in Yaowarat, mango sticky rice and boat noodles.',
    'cp.note2tag': 'Reminder', 'cp.note2title': 'Check in 2 hours early',
    'cp.note2text': 'Flight CGK → BKK, 12 May at 08.20.',
    'profil.title': 'Settings', 'set.account': 'Account & Security', 'set.lang': 'Language',
    'set.appearance': 'Appearance', 'set.dark': 'Dark mode', 'set.notif': 'Notifications',
    'set.data': 'Data & Storage', 'set.help': 'Help & Support', 'set.about': 'About NAVORA',
    'profil.logout': 'Sign out', 'profil.version': 'NAVORA v1.0 — Travel with Confidence',
    'lang.desc': 'Choose the app display language.', 'lang.current': 'English', 'common.close': 'Close',
    'detail.overview': 'Overview', 'detail.facts': 'Fun Facts', 'detail.regions': 'Journal & Culture', 'detail.culture': 'Culture & Food',
    'detail.localCulture': 'Local culture of {c}',
    'stat.capital': 'Capital', 'stat.pop': 'Population', 'stat.area': 'Area',
    'detail.about': 'About', 'detail.more': 'Read more <span>→</span>',
    'detail.weatherNow': 'Current Weather', 'w.humidity': 'Humidity', 'w.localtime': 'Local time',
    'detail.plan': 'Plan a Trip',
    'wz.tab': 'Tourist Attractions', 'wz.title': 'Tourist Attractions', 'wz.fact': 'Attraction Fact',
    'wz.save': 'Save place', 'wz.unsave': 'Remove save', 'wz.savedToast': 'Place saved', 'wz.unsavedToast': 'Place removed from saved',
    'wz.locBtn': 'View location', 'wz.locTitle': 'Detailed Location', 'wz.locCountry': 'Country', 'wz.locArea': 'City / Area', 'wz.locDesc': 'Location details',
    'wz.locNote': 'The location is shown as text, without a map, because the map cannot zoom to this place.',
    'wz.photoNone': 'No photo yet.', 'wz.none': 'No tourist spots for this country yet.', 'wz.change': 'Change Photo', 'wz.upload': 'Upload Photo', 'wz.reset': 'Remove Photo',
    'wz.photoSaved': 'Photo saved', 'wz.photoRemoved': 'Photo removed', 'wz.photoErr': 'Photo could not be saved. Use a smaller photo.',
    'wz.regionPhoto': 'Region photo', 'wz.countryPhoto': 'Country photo',
    'flights.title': 'Check Flight Departures', 'flights.open': 'Check Departure Schedule',
    'flights.notSet': 'The flight schedule link has not been set by the Admin yet. Please try again later.',
    'flights.defaultNote': 'All departure info is shown inside NAVORA. No links to FlightRadar24 or other outside sites.',
    'flights.setTitle': 'Set Flight Link (Admin)', 'flights.url': 'Flight check website/app URL', 'flights.label': 'Short name (optional)',
    'flights.save': 'Save Link', 'flights.clear': 'Clear Link', 'flights.saved': 'Link saved', 'flights.cleared': 'Link cleared',
    'flights.errUrl': 'URL must start with http:// or https://',
    'flights.howTitle': 'How to Use Flight Check',
    'flights.how': '1. Tap Check Departure Schedule.\n2. The departure board app opens in a new tab.\n3. Search your flight number, route or airport there.\n4. NAVORA stays open. Come back to this tab when done.',
    'flights.adminOnly': 'Only the Admin can set this link.',
    'flights.about': 'This departure board is built in NAVORA for ASEAN airports only: it shows today’s departures from the chosen airport with flight number, destination city and status.',
    'flights.liveNote': 'Real data: today’s departures from {p}. The table updates automatically with real schedules.',
    'flights.genNote': 'Real data for this airport is not available yet. Showing a NAVORA estimated schedule that changes every day.',
    'flights.loading': 'Loading real departure data...',
    'flights.openExt': 'Open external departure board (optional)',
    'flights.pickAirport': 'Pick an airport',
    'flights.searchPh': 'Search flight number, e.g. GA-402',
    'flights.depToday': 'Departures today',
    'flights.updated': 'Updated',
    'flights.colTime': 'Time', 'flights.colFlight': 'Flight', 'flights.colDest': 'To', 'flights.colStatus': 'Status',
    'flights.noFlights': 'No scheduled flights from this airport today.',
    'flights.st.onTime': 'On time', 'flights.st.boarding': 'Boarding', 'flights.st.delayed': 'Delayed', 'flights.st.departed': 'Departed', 'flights.st.ontime': 'On time', 'flights.st.scheduled': 'Scheduled', 'flights.st.cancelled': 'Cancelled', 'flights.st.finalCall': 'Final call',
    'hotels.title': 'Hotel Recommendations', 'hotels.sub': 'Hotels in all ASEAN countries and cities',
    'hotels.allCountries': 'All countries', 'hotels.searchPh': 'Search hotel or city...',
    'hotels.count': 'hotels', 'hotels.noResults': 'No matching hotel. Try other words.',
    'hotels.tier.mewah': 'Luxury', 'hotels.tier.sedang': 'Mid-range', 'hotels.tier.hemat': 'Budget',
    'hotels.amenities': 'Amenities', 'hotels.location': 'Location', 'hotels.book': 'Chat Hotel', 'hotels.notSet': 'Hotel chat is not available yet. Please try again later.',
    'hotels.note': 'Tap Chat Hotel to message this hotel admin directly inside NAVORA. Traveloka and other outside sites are not opened.',
    'hotels.adminUrl': 'Hotel booking link URL (applies to all hotels)', 'hotels.adminLabel': 'Short name (optional)',
    'hotels.adminSave': 'Save Hotel Link', 'hotels.adminClear': 'Clear Hotel Link', 'hotels.saved': 'Hotel link saved', 'hotels.cleared': 'Hotel link cleared',
    'hotels.addBtn': 'Add Hotel (Admin)', 'hotels.editBtn': 'Edit Info', 'hotels.delBtn': 'Delete',
    'hotels.editTitle': 'Edit Hotel Info (Admin)', 'hotels.addTitle': 'Add New Hotel (Admin)',
    'hotels.fName': 'Hotel name', 'hotels.fCity': 'City / region', 'hotels.fCountry': 'Country', 'hotels.fTier': 'Hotel class',
    'hotels.fDesc': 'Short description', 'hotels.fAmen': 'Amenities', 'hotels.saveInfo': 'Save Hotel Info', 'hotels.cancel': 'Cancel',
    'hotels.errName': 'Hotel name is required.', 'hotels.infoSaved': 'Hotel info saved', 'hotels.infoDeleted': 'Hotel deleted',
    'hotels.adminOnly': 'Only the Admin can change or add hotel info.',
    'hotels.chatTitle': 'Chat with the hotel admin', 'hotels.chatSub': 'Ask about rooms, prices and availability. Replies appear here.',
    'hotels.chatAdmin': 'Hotel admin', 'hotels.chatYou': 'You', 'hotels.chatPh': 'Write a message to the hotel admin...',
    'hotels.chatSend': 'Send', 'hotels.chatNeedLogin': 'Sign in first to chat.', 'hotels.chatEmpty': 'No messages yet. Ask about room availability here.',
    'hotels.chatReply': 'Thank you for contacting {h}. A room is available for your dates. Please send your check-in date, guests and special needs, and we will help book your room here. — {h} Admin',
    'hotels.chatGot': 'We received your message.', 'hotels.chatInbox': 'Hotel chat inbox', 'hotels.chatNone': 'No hotel chats yet.',
    'hotels.chatMark': 'Mark done', 'hotels.chatDone': 'Done', 'hotels.chatReplyPh': 'Reply as hotel admin...',
    'flights.detailTitle': 'Flight info', 'flights.gate': 'Gate', 'flights.terminal': 'Terminal',
    'flights.delayNote': 'This flight is delayed. Check the latest info before you go to the airport.',
    'flights.ontimeNote': 'This flight is on time. Arriving early is still advised.',
    'gd.regions': 'Journal & Culture',
    'rg.all': 'All', 'rg.wilayah': 'Regions', 'rg.journal': 'Traveler Journal', 'rg.culture': 'Culture & Food', 'rg.wisata': 'Tourist Spots',
    'rg.searchPh': 'Search region, food, tradition...',
    'rg.openAll': 'Expand all', 'rg.closeAll': 'Collapse all',
    'rg.items': 'items', 'rg.noResult': 'No region matches. Try another word.',
    'gd.entry': 'ASEAN Encyclopedia',
    'gd.entrySub': 'Country facts, provinces, food, culture and currencies',
    'gd.title': 'ASEAN Encyclopedia',
    'gd.tabCountry': 'Countries', 'gd.tabMoney': 'Currencies',
    'gd.fact': 'Country fact', 'gd.cityFact': 'City & province fact',
    'gd.lang': 'Language', 'gd.currency': 'Currency',
    'gd.food': 'Local food', 'gd.culture': 'Traditions & culture',
    'gd.gift': 'Souvenirs', 'gd.localLang': 'Local languages',
    'gd.note': 'Note', 'gd.dataNote': 'Encyclopedia content stays in Indonesian.',
    'gd.code': 'ISO code', 'gd.symbol': 'Symbol',
    'gd.crossFacts': 'Cross-currency facts',
    'w.title': 'Weather', 'w.feels': 'Feels', 'w.rain': 'Rain', 'w.wind': 'Wind',
    'w.hourly': 'Hourly', 'w.daily': 'Daily', 'w.weekly': 'Weekly',
    'w.alert': 'Disaster Warning', 'w.alertSub': 'No active warnings',
    'w.source': 'Source: Open-Meteo · Sunrise-Sunset.org', 'w.updated': 'Updated', 'w.sunrise': 'Sunrise', 'w.sunset': 'Sunset',
    'sync.title': 'Live Culture', 'sync.hint': 'Culture summaries, UNESCO heritage, country data (World Bank), and public holidays (Nager.Date).',
    'sync.langs': 'Official languages', 'sync.currency': 'Currency', 'sync.read': 'Read on Wikipedia',
    'sync.source': 'Source: Wikipedia · UNESCO · World Bank · Nager.Date', 'sync.empty': 'Culture data is not ready yet. Run the sync first.',
    'sync.updated': 'Synced', 'sync.photo': 'Photo: Wikimedia Commons',
    'sync.unesco': 'UNESCO Heritage', 'sync.worldbank': 'Country data (World Bank)',
    'sync.pop': 'Population', 'sync.gdp': 'GDP', 'sync.gdppc': 'GDP per capita', 'sync.life': 'Life expectancy', 'sync.net': 'Internet users',
    'sync.holidays': 'Public holidays', 'sync.nagerNote': 'Nager.Date covers Indonesia, Vietnam, Singapore, the Philippines, and Cambodia.',
    'sync.unsupported': 'Nager.Date holiday data is not available for this country yet.', 'sync.lastSync': 'Last sync',
    'tr.online': 'Online translation: Azure AI Translator', 'tr.offlineMode': 'Offline dictionary (online translation is not active yet).', 'tr.translating': 'Translating…',
    'tr.cache': 'Translation from synced data (Azure/MyMemory).', 'tr.mymemory': 'Online translation: MyMemory.',
    'hotels.syncNote': 'Extra hotels come from OpenStreetMap (© OpenStreetMap contributors, ODbL). Admin changes still take priority.',
    'wx.clear': 'Sunny', 'wx.cloudy': 'Cloudy', 'wx.lightRain': 'Light rain', 'wx.rain': 'Rain',
    'wx.partly': 'Partly cloudy', 'wx.drizzle': 'Drizzle', 'wx.storm': 'Thunderstorm', 'wx.fog': 'Foggy',
    'wx.offline': 'Live weather did not load. Showing sample numbers.',
    'tr.title': 'Offline Translator', 'tr.langId': 'Indonesian', 'tr.langEn': 'English',
    'tr.button': 'Translate', 'tr.phrases': 'Popular Phrases for Travelers',
    'tr.empty': 'Type text to translate.',
    'tr.to': 'Translate to', 'tr.notFound': 'This word or phrase is not in the offline dictionary yet.',
    'tr.voiceMissing': 'This language voice is not on this device yet. Try Chrome or Edge.',
    'tr.offline': 'Works without internet.',
    'clock.local': 'Local', 'clock.now': 'Now',
    'toast.noNotif': 'No new notifications',
    'toast.locate': 'Map moved to {x}',
    'toast.allDest': 'All ASEAN destinations',
    'toast.showing': 'Showing {x}',
    'toast.simpleMap': 'Simple map view',
    'toast.stdMap': 'Standard map view',
    'toast.filterSoon': 'Destination filter coming soon',
    'toast.guideSoon': 'Full guide coming soon',
    'toast.planOpen': 'Trip plan opened',
    'toast.tripDetail': 'Trip detail: 12 – 18 May 2025, Bangkok',
    'toast.newNote': 'New note coming soon',
    'toast.saved': 'Destination saved', 'toast.unsaved': 'Removed from saved',
    'saved.title': 'Saved Destinations', 'saved.count': '{n} saved', 'saved.empty': 'No saved destinations yet. Save a country from the map or its detail page, then write your note here.',
    'saved.open': 'Open details', 'saved.remove': 'Remove',
    'note.open': 'Destination note', 'note.sub': 'Visit tips, opening hours, budget, or your own note.',
    'note.label': 'Write a note', 'note.save': 'Add note', 'note.saveEdit': 'Save changes',
    'note.empty': 'No notes for this destination yet.', 'note.edit': 'Edit', 'note.delete': 'Delete',
    'note.added': 'Note added', 'note.updated': 'Note updated', 'note.deleted': 'Note deleted',
    'note.needText': 'Write the note first.',
    'save.dest': 'Save destination', 'save.saved': 'Saved',
    'lw.localTime': 'Local time', 'lw.weather': 'Weather', 'lw.loading': 'Loading weather…',
    'lw.offline': 'Live weather did not load — showing sample temperature. The clock still runs.',
    'lw.indonesiaNote': 'Indonesia has 3 time zones. The clock here uses WIB (Jakarta). WITA = WIB+1, WIT = WIB+2.',
    'toast.storySaved': 'Story saved',
    'toast.linkCopied': 'Story link copied',
    'toast.noStory': 'No stories in this tab yet.',
    'toast.langChanged': 'Display language changed',
    'toast.darkOn': 'Dark mode on', 'toast.darkOff': 'Light mode on',
    'toast.signedOut': 'You are signed out',
    'toast.copied': 'Text copied', 'toast.copyFail': 'Could not copy text',
    'toast.noVoice': 'Voice is not available on this device',
    'toast.translated': 'Text translated', 'toast.phraseDone': 'Phrase translated',
    'toast.soonTpl': '{x} coming soon',
    'toast.emptyResult': 'No results for “{q}”.',
  },
};

const state = {
  lang: 'id',
  dark: false,
  tab: 'peta',
  expTab: 'budaya',
  map: 'thailand',
  detail: null,
  weatherTab: 'jam',
  journalTab: 'anda',
  transLang: 'id',
  transTo: 'en',
  layerIndex: 0,
  guide: 'indonesia',
  guideTab: 'negara',
  feature: 0,
  weather: 'thailand',
};

const t = key => (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.id[key] ?? key;
const pick = (id, en) => (state.lang === 'en' ? en : id);

/* ============================================================
   DATA
   ============================================================ */
const COUNTRIES = {
  thailand: {
    name: 'Thailand', nameEn: 'Thailand', native: 'Kingdom of Thailand', flag: '🇹🇭',
    temp: 32, city: 'Bangkok', popCity: 'Bangkok', tz: 7, pop: 71.7, popUnit: 'juta', area: 513120,
    tag: 'Nagara Seribu Pagoda', tagEn: 'Land of a Thousand Temples', img: 'img/hero.jpg',
    about: 'Thailand adalah negara di Asia Tenggara yang terkenal dengan budaya yang kaya, wisata alam yang indah, dan kulinernya yang lezat.',
    aboutEn: 'Thailand sits in the heart of Southeast Asia, known for its rich culture, beautiful nature and bold street food.',
  },
  indonesia: {
    name: 'Indonesia', nameEn: 'Indonesia', native: 'Republic of Indonesia', flag: '🇮🇩',
    temp: 31, city: 'Jakarta', popCity: 'Bali', tz: 8, pop: 277.5, popUnit: 'juta', area: 1904569,
    tag: 'Negeri Seribu Pulau', tagEn: 'Archipelago of Wonders', img: 'img/indonesia.jpg',
    about: 'Indonesia adalah negara kepulauan terbesar di dunia, dengan lebih dari 17.000 pulau, budaya yang beragam, dan pantai tropis yang memukau.',
    aboutEn: 'Indonesia is the largest archipelago in the world, with more than 17,000 islands, diverse cultures and stunning tropical beaches.',
  },
  vietnam: {
    name: 'Vietnam', nameEn: 'Vietnam', native: 'Socialist Republic of Vietnam', flag: '🇻🇳',
    temp: 30, city: 'Hanoi', popCity: 'Ho Chi Minh City', tz: 7, pop: 100.3, popUnit: 'juta', area: 331210,
    tag: 'Pesona Indochina', tagEn: 'Indochina Charm', img: 'img/vietnam.jpg',
    about: 'Vietnam memadukan kota tua yang tenang, sawah bertingkat, dan kuliner jalanan yang terkenal. Cocok untuk perjalanan budaya dan alam.',
    aboutEn: 'Vietnam blends quiet old towns, terraced rice fields and famous street food. It suits culture and nature trips.',
  },
  malaysia: {
    name: 'Malaysia', nameEn: 'Malaysia', native: 'Federation of Malaysia', flag: '🇲🇾',
    temp: 31, city: 'Kuala Lumpur', popCity: 'Kuala Lumpur', tz: 8, pop: 34.3, popUnit: 'juta', area: 330803,
    tag: 'Negeri Jiran Penuh Warna', tagEn: 'Colourful Neighbour', img: 'img/malaysia.jpg',
    about: 'Malaysia menawarkan menara kota yang megah, hutan hujan tua, dan pantai di kedua sisi semenanjung. Mudah dijangkau dari Indonesia.',
    aboutEn: 'Malaysia offers grand city towers, ancient rainforest and beaches on both sides of the peninsula. It is easy to reach.',
  },
  singapura: {
    name: 'Singapura', nameEn: 'Singapore', native: 'Republic of Singapore', flag: '🇸🇬',
    temp: 30, city: 'Singapore', popCity: 'Singapore', tz: 8, pop: 5.9, popUnit: 'juta', area: 734,
    tag: 'Kota Taman Modern', tagEn: 'Modern Garden City', img: 'img/singapura.jpg',
    about: 'Singapura adalah kota taman yang rapi, dengan transportasi mudah, taman ikonik, dan pusat kuliner yang lengkap sepanjang hari.',
    aboutEn: 'Singapore is a tidy garden city with easy transport, iconic parks and food centres open all day.',
  },
  filipina: {
    name: 'Filipina', nameEn: 'Philippines', native: 'Republic of the Philippines', flag: '🇵🇭',
    temp: 32, city: 'Manila', popCity: 'Cebu', tz: 8, pop: 117.3, popUnit: 'juta', area: 300000,
    tag: 'Tujuh Ribu Pulau', tagEn: 'Seven Thousand Islands', img: 'img/filipina.jpg',
    about: 'Filipina punya lebih dari 7.000 pulau, air laut yang jernih, dan pantai yang cocok untuk menyelam serta bersantai.',
    aboutEn: 'The Philippines has more than 7,000 islands, clear water and beaches made for diving and resting.',
  },
  kamboja: {
    name: 'Kamboja', nameEn: 'Cambodia', native: 'Kingdom of Cambodia', flag: '🇰🇭',
    temp: 33, city: 'Phnom Penh', popCity: 'Siem Reap', tz: 7, pop: 17.4, popUnit: 'juta', area: 181035,
    tag: 'Kuil Angkor yang Megah', tagEn: 'Magnificent Angkor', img: 'img/kamboja.jpg',
    about: 'Kamboja terkenal dengan kompleks Angkor Wat, warisan dunia yang megah, dan sungai Mekong yang membelah negeri.',
    aboutEn: 'Cambodia is famous for the vast Angkor Wat temple complex, a world heritage site, and the Mekong river.',
  },
  laos: {
    name: 'Laos', nameEn: 'Laos', native: "Lao People's Democratic Republic", flag: '🇱🇦',
    temp: 28, city: 'Vientiane', popCity: 'Luang Prabang', tz: 7, pop: 7.7, popUnit: 'juta', area: 236800,
    tag: 'Negeri Sejuta Gajah', tagEn: 'Land of a Million Elephants', img: 'img/laos.jpg',
    about: 'Laos adalah negeri tenang di sepanjang Mekong, dengan kuil emas, air terjun, dan pegunungan hijau yang masih alami.',
    aboutEn: 'Laos is a calm country along the Mekong, with golden temples, waterfalls and green mountains.',
  },
  myanmar: {
    name: 'Myanmar', nameEn: 'Myanmar', native: 'Republic of the Union of Myanmar', flag: '🇲🇲',
    temp: 31, city: 'Naypyidaw', popCity: 'Yangon', tz: 6.5, pop: 54.6, popUnit: 'juta', area: 676578,
    tag: 'Tanah Pagoda Emas', tagEn: 'Land of Golden Pagodas', img: 'img/myanmar.jpg',
    about: 'Myanmar punya ribuan pagoda, danau yang tenang, dan matahari terbit keemasan yang menjadi buruan para fotografer.',
    aboutEn: 'Myanmar has thousands of pagodas, quiet lakes and golden sunrises that photographers love.',
  },
  brunei: {
    name: 'Brunei', nameEn: 'Brunei', native: 'Brunei Darussalam', flag: '🇧🇳',
    temp: 30, city: 'Bandar Seri Begawan', popCity: 'Bandar Seri Begawan', tz: 8, pop: 452, popUnit: 'ribu', area: 5765,
    tag: 'Kerajaan Damai', tagEn: 'The Abode of Peace', img: 'img/brunei.jpg',
    about: 'Brunei adalah kerajaan kecil yang damai, dengan masjid megah, hutan hujan, dan desa air yang khas.',
    aboutEn: 'Brunei is a small, peaceful kingdom with grand mosques, rainforest and a unique water village.',
  },
  timorleste: {
    name: 'Timor-Leste', nameEn: 'Timor-Leste', native: 'República Democrática de Timor-Leste', flag: '🇹🇱',
    temp: 30, city: 'Dili', popCity: 'Dili', tz: 9, pop: 1.4, popUnit: 'juta', area: 14874,
    tag: 'Permata Nusa Tenggara', tagEn: 'Pearl of Nusa Tenggara', img: 'img/timorleste.jpg',
    about: 'Timor-Leste adalah negara muda di timur Nusa Tenggara, dengan pantai jernih, pegunungan hijau, dan budaya yang kuat.',
    aboutEn: 'Timor-Leste is a young nation in eastern Nusa Tenggara, with clear beaches, green mountains and strong culture.',
  },
};

const MAP_POINTS = [
  { key: 'thailand', lat: 15.87, lng: 100.99 },
  { key: 'indonesia', lat: -2.5, lng: 118.0 },
  { key: 'vietnam', lat: 16.05, lng: 107.4 },
  { key: 'malaysia', lat: 4.2, lng: 102.0 },
  { key: 'singapura', lat: 1.35, lng: 103.82 },
  { key: 'filipina', lat: 12.88, lng: 121.77 },
  { key: 'kamboja', lat: 12.57, lng: 104.99 },
  { key: 'laos', lat: 17.97, lng: 102.6 },
  { key: 'myanmar', lat: 21.9, lng: 95.96 },
  { key: 'brunei', lat: 4.53, lng: 114.72 },
  { key: 'timorleste', lat: -8.55, lng: 125.57 },
];

/* Kotak batas tiap negara: [selatan, barat, utara, timur] untuk zoom otomatis. */
const MAP_BOUNDS = {
  thailand: [5.6, 97.3, 20.5, 105.6],
  indonesia: [-11.0, 94.9, 6.1, 141.1],
  vietnam: [8.2, 102.1, 23.4, 109.5],
  malaysia: [0.85, 99.6, 7.4, 119.3],
  singapura: [1.16, 103.6, 1.47, 104.05],
  filipina: [4.2, 116.9, 21.3, 127.0],
  kamboja: [10.3, 102.3, 14.8, 107.7],
  laos: [13.9, 100.1, 22.6, 107.7],
  myanmar: [9.6, 92.1, 28.6, 101.2],
  brunei: [4.0, 114.0, 5.1, 115.4],
  timorleste: [-9.5, 124.0, -8.1, 127.4],
};

const POPULAR_CITIES = [
  { key: 'thailand' }, { key: 'indonesia' }, { key: 'malaysia' },
  { key: 'singapura' }, { key: 'filipina' }, { key: 'vietnam' },
  { key: 'kamboja' }, { key: 'laos' }, { key: 'myanmar' },
  { key: 'brunei' }, { key: 'timorleste' },
];

/* ============================================================
   CUACA LANGSUNG (Open-Meteo, tanpa kunci API)
   ============================================================ */
const WX_POINTS = {
  thailand: [13.75, 100.5], indonesia: [-8.65, 115.22], malaysia: [3.14, 101.69],
  singapura: [1.29, 103.85], filipina: [14.6, 120.98], vietnam: [10.78, 106.7],
  kamboja: [13.36, 103.86], laos: [19.89, 102.14], myanmar: [16.8, 96.15],
  brunei: [4.89, 114.94], timorleste: [-8.56, 125.56],
};
const LIVE = {};
let liveAt = 0, liveLoading = false, liveFail = false;
const SUN = {};

/* Zona waktu IANA resmi tiap negara (tanpa DST di ASEAN).
   Jam dihitung di perangkat pakai Intl.DateTimeFormat, jadi tidak perlu API tambahan. */
const IANA_TZ = {
  thailand: 'Asia/Bangkok', indonesia: 'Asia/Makassar', vietnam: 'Asia/Ho_Chi_Minh',
  malaysia: 'Asia/Kuala_Lumpur', singapura: 'Asia/Singapore', filipina: 'Asia/Manila',
  kamboja: 'Asia/Phnom_Penh', laos: 'Asia/Vientiane', myanmar: 'Asia/Yangon',
  brunei: 'Asia/Brunei', timorleste: 'Asia/Dili',
};
function syncedZone(key) {
  const s = window.NAVORA_SYNC && window.NAVORA_SYNC.timezones && window.NAVORA_SYNC.timezones[key];
  return s || null;
}
function ianaOffset(key, date = new Date()) {
  const sz = syncedZone(key);
  const tz = (sz && sz.iana) || IANA_TZ[key];
  if (!tz) return COUNTRIES[key] ? COUNTRIES[key].tz : 7;
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }).formatToParts(date);
    const o = {};
    parts.forEach(p => { if (p.type !== 'literal') o[p.type] = p.value; });
    const asUTC = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
    const diff = asUTC - Math.floor(date.getTime() / 1000) * 1000;
    return Math.round(diff / 900000) / 4;
  } catch {
    const sz = syncedZone(key);
    if (sz && Number.isFinite(sz.offsetHours)) return sz.offsetHours;
    return COUNTRIES[key] ? COUNTRIES[key].tz : 7;
  }
}
function fmtInZone(value, key, opts) {
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d.getTime())) return '--:--';
  try {
    return new Intl.DateTimeFormat(state.lang === 'en' ? 'en-GB' : 'id-ID', Object.assign({
      timeZone: IANA_TZ[key] || 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', hour12: false,
    }, opts || {})).format(d);
  } catch { return hhmm(d); }
}

const WX_CODE = [
  [[0], 'wx.clear', 'sun'],
  [[1, 2], 'wx.partly', 'cloud'],
  [[3], 'wx.cloudy', 'cloud'],
  [[45, 48], 'wx.fog', 'cloud'],
  [[51, 53, 55, 56, 57], 'wx.drizzle', 'rain'],
  [[61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86], 'wx.rain', 'rain'],
  [[95, 96, 99], 'wx.storm', 'storm'],
];

function wxInfo(code) {
  for (const [codes, k, icon] of WX_CODE) if (codes.includes(code)) return { k, icon };
  return { k: 'wx.cloudy', icon: 'cloud' };
}
const wxOf = key => LIVE[key] || null;
function tzOf(key) {
  // Jam mengikuti zona waktu asli lokasi yang ditampilkan (Open-Meteo) atau zona IANA negara.
  const w = LIVE[key];
  if (w && Number.isFinite(w.offset)) return w.offset;
  return ianaOffset(key);
}
function wxTemp(key) {
  const w = LIVE[key];
  return w && Number.isFinite(w.temp) ? Math.round(w.temp) : COUNTRIES[key].temp;
}
function wxDesc(key) { const w = LIVE[key]; return w ? t(wxInfo(w.code).k) : t('wx.clear'); }
function wxIcon(key) { const w = LIVE[key]; return w ? wxInfo(w.code).icon : 'sun'; }

async function loadLiveWeather() {
  if (liveLoading) return;
  liveLoading = true;
  const keys = Object.keys(WX_POINTS);
  const lat = keys.map(k => WX_POINTS[k][0]).join(',');
  const lon = keys.map(k => WX_POINTS[k][1]).join(',');
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m' +
    '&hourly=temperature_2m,weather_code,precipitation_probability' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
    '&timezone=auto&forecast_days=7';
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const list = Array.isArray(json) ? json : [json];
    keys.forEach((k, i) => {
      const d = list[i];
      if (!d || !d.current) return;
      const cur = d.current;
      const h = d.hourly || {};
      const times = h.time || [];
      const stamp = String(cur.time).slice(0, 13) + ':00';
      let idx = times.indexOf(stamp);
      if (idx < 0) idx = 0;
      const hourly = [];
      for (let j = idx; j < Math.min(idx + 9, times.length); j++) {
        if (!Number.isFinite(h.temperature_2m[j])) continue;
        hourly.push({ time: times[j], temp: h.temperature_2m[j], code: h.weather_code[j] });
      }
      const dd = d.daily || {};
      const daily = (dd.time || []).map((time, j) => ({
        time, code: dd.weather_code[j],
        max: dd.temperature_2m_max[j], min: dd.temperature_2m_min[j],
        rain: Number.isFinite((dd.precipitation_probability_max || [])[j]) ? dd.precipitation_probability_max[j] : 0,
      })).filter(d2 => Number.isFinite(d2.max));
      LIVE[k] = {
        offset: Number.isFinite(d.utc_offset_seconds) ? d.utc_offset_seconds / 3600 : COUNTRIES[k].tz,
        temp: cur.temperature_2m,
        feels: cur.apparent_temperature,
        hum: cur.relative_humidity_2m,
        wind: cur.wind_speed_10m,
        code: cur.weather_code,
        rain: Number.isFinite((h.precipitation_probability || [])[idx]) ? h.precipitation_probability[idx] : 0,
        rainToday: Number.isFinite((dd.precipitation_probability_max || [])[0]) ? dd.precipitation_probability_max[0] : 0,
        hourly, daily,
      };
    });
    liveAt = Date.now();
    liveFail = false;
  } catch (e) {
    liveFail = true;
  } finally {
    liveLoading = false;
    refreshWeatherViews();
  }
}

function refreshWeatherViews() {
  renderExplore();
  renderFeature();
  renderWorldClock();
  renderWeather();
  renderSavedPanel();
  if (typeof renderASEANWeather === 'function') renderASEANWeather();
  if (state.detail) fillDetail(state.detail);
  Object.entries(markers).forEach(([k, m]) => {
    if (m && m.setTooltipContent && COUNTRIES[k]) {
      m.setTooltipContent(`<div class="pin-temp">${COUNTRIES[k].flag} ${cname(COUNTRIES[k])} ${wxTemp(k)}°C</div>`);
    }
  });
  clockTick();
}

const POSTS = [
  { user: 'travelwithsara', place: 'Bangkok, Thailand', time: '2 jam lalu', img: 'img/watarun.jpg', shot: '1/4', likes: 12500, comments: 342, cap: 'Sunset vibes di Wat Arun', tags: '#Thailand #Bangkok #TravelDiary', follows: true, order: 1 },
  { user: 'jalan_jauh', place: 'Phuket, Thailand', time: '3 jam lalu', img: 'img/beach.jpg', shot: '1/3', likes: 8420, comments: 196, cap: 'Air lautnya jernih sekali, cocok untuk island hopping', tags: '#Phuket #IslandHopping #SummerVibes', follows: true, order: 2 },
  { user: 'nabila.putri', place: 'Bangkok, Thailand', time: '5 jam lalu', img: 'img/bangkok.jpg', shot: '2/5', likes: 5310, comments: 88, cap: 'Malam terakhir di Bangkok, kota yang tidak pernah tidur', tags: '#Bangkok #NightView #CityLights', follows: false, order: 3 },
  { user: 'asean.trip', place: 'Siem Reap, Kamboja', time: '7 jam lalu', img: 'img/temple.jpg', shot: '1/2', likes: 9740, comments: 241, cap: 'Matahari terbenam di Angkor Wat, tenang dan megah', tags: '#Cambodia #AngkorWat #Sunset', follows: false, order: 4 },
];
const postState = POSTS.map(p => ({ likes: p.likes, liked: false, saved: false }));

const HOURLY_TEMPS = [32, 33, 33, 32, 31, 30, 29];
const DAILY = [
  { temp: '33°', k: 'wx.clear' }, { temp: '32°', k: 'wx.clear' }, { temp: '31°', k: 'wx.cloudy' },
  { temp: '30°', k: 'wx.lightRain' }, { temp: '32°', k: 'wx.clear' },
  { temp: '33°', k: 'wx.clear' }, { temp: '32°', k: 'wx.cloudy' },
];
const WEEKLY = [
  { temp: '32°', k: 'wx.clear' }, { temp: '31°', k: 'wx.rain' },
  { temp: '30°', k: 'wx.rain' }, { temp: '33°', k: 'wx.clear' },
];

const PHRASES = [
  { id: 'Di mana toilet?', en: 'Where is the restroom?' },
  { id: 'Berapa harganya?', en: 'How much is it?' },
  { id: 'Tolong, saya butuh bantuan', en: 'Please, I need help' },
  { id: 'Saya mau ke bandara', en: 'I want to go to the airport' },
  { id: 'Terima kasih banyak', en: 'Thank you very much' },
];

const WORDS = {
  'halo': 'hello', 'hai': 'hi', 'selamat': 'good', 'datang': 'come', 'di': 'at', 'dan': 'and',
  'terima': 'thank', 'kasih': 'you', 'apa': 'what', 'kabar': 'news', 'berapa': 'how much', 'harganya': 'price',
  'toilet': 'toilet', 'tidak': 'no', 'ya': 'yes', 'pagi': 'morning', 'malam': 'evening', 'siang': 'afternoon',
  'permisi': 'excuse me', 'tolong': 'please', 'saya': 'I', 'mau': 'want', 'makan': 'eat', 'minum': 'drink',
  'air': 'water', 'nasi': 'rice', 'goreng': 'fried', 'bandara': 'airport', 'hotel': 'hotel', 'tiket': 'ticket',
  'pesawat': 'plane', 'pantai': 'beach', 'indah': 'beautiful', 'sekali': 'very', 'butuh': 'need',
  'bantuan': 'help', 'ke': 'to', 'dari': 'from', 'ini': 'this', 'itu': 'that', 'berapa?': 'how much?',
  'nama': 'name', 'saya?': 'me?', 'baik': 'good', 'teman': 'friend', 'jalan': 'street', 'pasar': 'market',
  'uang': 'money', 'mahal': 'expensive', 'murah': 'cheap', 'enak': 'delicious', 'maaf': 'sorry',
};

const REVERSE = Object.fromEntries(
  Object.entries(WORDS).filter(([, v]) => !v.includes(' ')).map(([k, v]) => [v, k])
);
PHRASES.forEach(p => { REVERSE[p.en.toLowerCase()] = p.id.toLowerCase(); });

/* ============================================================
   HELPERS
   ============================================================ */
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}

function fill(tpl, vars) {
  return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll('{' + k + '}', v), tpl);
}

const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

const pad = n => String(n).padStart(2, '0');
const hhmm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());

function nowAt(tzHours) {
  const now = new Date();
  return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + tzHours * 3600000);
}

function clockTick() {
  const now = new Date();
  const clock = $('#clockTime');
  if (clock) clock.textContent = hhmm(now);
  const wx = COUNTRIES[weatherKey()];
  if (wx) {
    if ($('#wClock')) $('#wClock').textContent = hhmm(nowAt(tzOf(weatherKey())));
    if ($('#srcTime')) $('#srcTime').textContent = hhmm(nowAt(tzOf(weatherKey())));
  }
  const country = COUNTRIES[state.map];
  if (country && $('#mapCardTime')) {
    $('#mapCardTime').textContent = hhmm(nowAt(tzOf(state.map))) + ' ' + zoneName(state.map, tzOf(state.map));
  }
  if (country && $('#mapCardWx')) $('#mapCardWx').textContent = wxTemp(state.map) + '°C · ' + wxDesc(state.map);
  if (state.detail) updateLocalWidget();
  if (state.detail) {
    const c = COUNTRIES[state.detail];
    if (c && $('#detailTime')) $('#detailTime').textContent = hhmm(nowAt(tzOf(state.detail)));
  }
  const f = COUNTRIES[featureKey()];
  if (f && $('#featureWeather')) $('#featureWeather').textContent = wxTemp(featureKey()) + '°C · ' + hhmm(nowAt(tzOf(featureKey())));
  updateWorldClock();
}

const cname = c => pick(c.name, c.nameEn);
const ctag = c => pick(c.tag, c.tagEn);

function formatPop(c) {
  const num = String(c.pop).replace('.', state.lang === 'id' ? ',' : '.');
  const unit = c.popUnit === 'ribu' ? pick('ribu', 'thousand') : pick('juta', 'million');
  return num + ' ' + unit;
}

function formatArea(c) {
  return c.area.toLocaleString(state.lang === 'en' ? 'en-US' : 'id-ID') + ' km²';
}

/* ============================================================
   SOROTAN NEGARA (tampilan awal)
   ============================================================ */
const FEATURE_ORDER = Object.keys(COUNTRIES);
let featureTimer = null;

const featureKey = () => FEATURE_ORDER[state.feature] || 'thailand';

function renderFeature() {
  const c = COUNTRIES[featureKey()];
  const img = $('#featureImg');
  if (!img || !c) return;
  img.src = c.img;
  img.alt = c.popCity + ', ' + cname(c);
  img.classList.remove('is-fade');
  void img.offsetWidth;
  img.classList.add('is-fade');
  $('#featureTitle').textContent = c.popCity + ', ' + cname(c);
  $('#featureDesc').textContent = ctag(c);
  $('#featureWeather').textContent = wxTemp(featureKey()) + '°C · ' + hhmm(nowAt(tzOf(featureKey())));
  $('#featureCard').dataset.key = featureKey();
  $('#quickWeatherSub').textContent = c.popCity + ' ' + wxTemp(featureKey()) + '°C, ' + wxDesc(featureKey());
  $('#featureDots').innerHTML = FEATURE_ORDER.map((k, i) =>
    `<button class="fdot ${i === state.feature ? 'is-on' : ''}" data-feature="${i}" aria-label="${esc(COUNTRIES[k].popCity + ', ' + cname(COUNTRIES[k]))}"></button>`
  ).join('');
}

function startFeature() {
  clearInterval(featureTimer);
  featureTimer = setInterval(() => {
    if (state.tab !== 'eksplorasi' || state.push) return;
    state.feature = (state.feature + 1) % FEATURE_ORDER.length;
    renderFeature();
  }, 6000);
}

/* ============================================================
   WAKTU PER NEGARA
   ============================================================ */
function tzLabel(tz) {
  const h = Math.floor(tz);
  const m = Math.round((tz - h) * 60);
  return 'UTC+' + h + (m ? ':' + pad(m) : '');
}

const TZ_ZONES = {
  thailand: ['ICT', 'Indochina Time'],
  indonesia: ['WITA', 'Waktu Indonesia Tengah'], // titik cuaca di Bali (UTC+8); WIB UTC+7, WIT UTC+9
  vietnam: ['ICT', 'Indochina Time'],
  malaysia: ['MYT', 'Malaysia Time'],
  singapura: ['SGT', 'Singapore Time'],
  filipina: ['PHT', 'Philippine Time'],
  kamboja: ['ICT', 'Indochina Time'],
  laos: ['ICT', 'Indochina Time'],
  myanmar: ['MMT', 'Myanmar Time'],
  brunei: ['BNT', 'Brunei Time'],
  timorleste: ['TLT', 'Timor-Leste Time'],
};
const hhmmss = d => hhmm(d) + ':' + pad(d.getSeconds());
function zoneName(key, tz) {
  const z = TZ_ZONES[key];
  const base = z ? z[0] + ' · ' : '';
  return base + tzLabel(tz);
}

function renderWorldClock() {
  const box = $('#worldClock');
  if (!box) return;
  box.innerHTML = FEATURE_ORDER.map(k => {
    const c = COUNTRIES[k];
    return `<button class="wclock" data-wc="${k}">
      <span class="wclock__top"><span class="flag-sm">${c.flag}</span><em>${zoneName(k, tzOf(k))}</em></span>
      <b data-wc-time="${k}">--:--</b>
      <small>${esc(guideName(k))}</small>
    </button>`;
  }).join('');
  updateWorldClock();
}

function updateWorldClock() {
  $$('[data-wc-time]').forEach(el => {
    const c = COUNTRIES[el.dataset.wcTime];
    if (c) el.textContent = hhmm(nowAt(tzOf(el.dataset.wcTime)));
  });
}

/* ============================================================
   CUACA (mengikuti negara terpilih)
   ============================================================ */
function weatherKey() { return COUNTRIES[state.weather] ? state.weather : 'thailand'; }

/* Jam matahari terbit & terbenam dari Sunrise-Sunset.org (gratis, tanpa kunci). */
function syncWeatherOf(key) {
  const w = window.NAVORA_SYNC && window.NAVORA_SYNC.weather;
  return (w && w[key]) ? w[key] : null;
}
function syncSunOf(key) {
  const s = syncWeatherOf(key);
  return (s && s.sunrise && s.sunset) ? { sunrise: s.sunrise, sunset: s.sunset, at: Date.parse(s.at || '') || 0 } : null;
}
/* Isi cuaca awal dari hasil sync (sync-data.js) supaya tetap tampil sebelum Open-Meteo menjawab. */
function seedSyncWeather() {
  Object.keys(WX_POINTS).forEach(k => {
    const s = syncWeatherOf(k);
    if (!s || LIVE[k] || !Number.isFinite(s.temp) || !COUNTRIES[k]) return;
    LIVE[k] = {
      offset: Number.isFinite(s.offset) ? s.offset : COUNTRIES[k].tz,
      temp: s.temp, feels: s.feels, hum: s.hum, wind: s.wind, code: s.code,
      rain: Number.isFinite(s.rain) ? s.rain : 0,
      rainToday: Number.isFinite(s.rainToday) ? s.rainToday : 0,
      hourly: [], daily: [],
    };
  });
}
function renderSunTimes(key) {
  const s = SUN[key] || syncSunOf(key);
  const a = $('#wxSunrise'), b = $('#wxSunset');
  if (!s) { if (a) a.textContent = '--:--'; if (b) b.textContent = '--:--'; return; }
  if (a) a.textContent = fmtInZone(s.sunrise, key);
  if (b) b.textContent = fmtInZone(s.sunset, key);
}
function ensureSunTimes(key) {
  const p = WX_POINTS[key];
  if (!p) return;
  const s = SUN[key];
  if (s && Date.now() - s.at < 6 * 3600000) { renderSunTimes(key); return; }
  fetch('https://api.sunrise-sunset.org/json?lat=' + p[0] + '&lng=' + p[1] + '&formatted=0')
    .then(r => r.ok ? r.json() : Promise.reject(new Error('http ' + r.status)))
    .then(d => {
      if (!d || !d.results || !d.results.sunrise) return;
      SUN[key] = { sunrise: d.results.sunrise, sunset: d.results.sunset, at: Date.now() };
      if (key === weatherKey()) renderSunTimes(key);
    })
    .catch(() => { renderSunTimes(key); });
}

function renderWeather() {
  const c = COUNTRIES[weatherKey()];
  if (!c) return;
  const img = $('#wxHeroImg');
  if (img) { img.src = c.img; img.alt = c.popCity + ', ' + cname(c); }
  $('#wxPlace').textContent = c.popCity + ', ' + cname(c);
  const w = wxOf(weatherKey());
  $('#wxTemp').textContent = wxTemp(weatherKey()) + '°C';
  $('#wxDesc').textContent = wxDesc(weatherKey());
  $('#wxFeels').textContent = (w && Number.isFinite(w.feels) ? Math.round(w.feels) : c.temp + 3) + '°C';
  $('#wxRain').textContent = (w ? Math.round(w.rain || w.rainToday || 0) : (c.temp >= 32 ? 35 : 15)) + '%';
  $('#wxHum').textContent = (w && Number.isFinite(w.hum) ? Math.round(w.hum) : 62 + (c.temp % 12)) + '%';
  $('#wxWind').textContent = (w && Number.isFinite(w.wind) ? Math.round(w.wind) : 8 + (c.temp % 7)) + ' ' + pick('km/j', 'km/h');
  const heroSun = document.querySelector('.weather-hero__sun use');
  if (heroSun) heroSun.setAttribute('href', '#ic-' + wxIcon(weatherKey()));
  $('#wClock').textContent = hhmm(nowAt(tzOf(weatherKey())));
  $('#srcTime').textContent = hhmm(nowAt(tzOf(weatherKey())));
  renderHourly();
  ensureSunTimes(weatherKey());
  renderSunTimes(weatherKey());
}

function openWeather(key) {
  state.weather = key || featureKey();
  renderWeather();
  openPush('cuaca');
}

/* ============================================================
   NAVIGASI
   ============================================================ */
function showTab(id) {
  closePush(false);
  $('#langSheet') && closeSheet();
  $$('.view[data-tab]').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + id));
  $$('.tab').forEach(tb => tb.classList.toggle('is-active', tb.dataset.view === id));
  state.tab = id;
  const v = $('#view-' + id);
  if (v) v.scrollTop = 0;
  updateToTop();
  if (id === 'peta') setTimeout(() => map && map.invalidateSize(), 60);
}

/* ---------- tombol kembali ke atas ---------- */
function activeTabView() {
  return document.querySelector('.view.is-active');
}
function updateToTop() {
  const btn = $('#toTop');
  if (!btn) return;
  const v = activeTabView();
  btn.classList.toggle('is-on', !!v && v.scrollTop > 240);
}

function openPush(id, after) {
  prevFocus = document.activeElement;
  $$('.view[data-tab]').forEach(v => v.classList.remove('is-active'));
  $$('.view--push').forEach(v => v.classList.remove('is-active'));
  const v = $('#view-' + id);
  v.classList.add('is-active');
  v.scrollTop = 0;
  state.push = id;
  updateToTop();
  if (after) after(v);
}

function closePush(restore = true) {
  if (!state.push) return;
  $$('.view--push').forEach(v => v.classList.remove('is-active'));
  state.push = null;
  if (restore) {
    $$('.view[data-tab]').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + state.tab));
    $$('.tab').forEach(tb => tb.classList.toggle('is-active', tb.dataset.view === state.tab));
    if (state.tab === 'peta') setTimeout(() => map && map.invalidateSize(), 60);
    if (prevFocus && prevFocus.focus) prevFocus.focus();
  }
  updateToTop();
}
let prevFocus = null;

/* ============================================================
   TEMA GELAP
   ============================================================ */
function applyDark(on, save = true) {
  state.dark = on;
  $('#app').classList.toggle('dark', on);
  $('#darkSwitch').setAttribute('aria-checked', String(on));
  const btn = $('#themeBtn');
  btn.classList.toggle('is-on', on);
  btn.setAttribute('aria-pressed', String(on));
  const use = btn.querySelector('use');
  if (use) use.setAttribute('href', on ? '#ic-sun' : '#ic-moon');
  if (save) { try { localStorage.setItem('navora:dark', on ? '1' : '0'); } catch {} }
}

/* ============================================================
   BAHASA
   ============================================================ */
function applyLang(lang, save = true) {
  state.lang = lang;
  document.documentElement.lang = lang;

  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });

  $('#langValue').textContent = t('lang.current');
  $('#langFlag').textContent = lang === 'id' ? '🇮🇩' : '🇬🇧';
  const toTopEl = $('#toTop');
  if (toTopEl) toTopEl.setAttribute('aria-label', t('common.toTop'));
  const replyCancel = $('#cmtReplyCancel');
  if (replyCancel) replyCancel.setAttribute('aria-label', t('jr.replyCancel'));
  $$('.lang-opt').forEach(b => b.classList.toggle('is-active', b.dataset.setLang === lang));

  renderExplore();
  renderFeature();
  renderWorldClock();
  renderJournal();
  renderComments();
  renderTransTarget();
  renderPhrases();
  renderGuide();
  renderChecklist();
  renderFlagGrid();
  renderNotes();
  renderWeather();
  renderSavedPanel();
  renderDestNotes();
  if (typeof renderASEANWeather === 'function') renderASEANWeather();
  if (typeof renderDepartures === 'function') renderDepartures();
  if (typeof renderHotels === 'function') renderHotels();
  if (typeof renderSyncCulture === 'function') renderSyncCulture();
  syncSaveButtons();
  refreshCountry();
  if (searchInput.value.trim()) renderSuggest(searchInput.value);

  if (save) { try { localStorage.setItem('navora:lang', lang); } catch {} }
}

function openSheet() {
  const sheet = $('#langSheet'), back = $('#langBackdrop');
  back.hidden = false;
  sheet.hidden = false;
  requestAnimationFrame(() => {
    back.classList.add('is-open');
    sheet.classList.add('is-open');
    const active = sheet.querySelector('.lang-opt.is-active') || sheet.querySelector('.lang-opt');
    if (active) active.focus();
  });
}

function closeSheet() {
  const sheet = $('#langSheet'), back = $('#langBackdrop');
  if (sheet.hidden) return;
  back.classList.remove('is-open');
  sheet.classList.remove('is-open');
  setTimeout(() => {
    if (!sheet.classList.contains('is-open')) { sheet.hidden = true; back.hidden = true; }
  }, 320);
  if (state.push === 'lang') state.push = null;
}

/* ============================================================
   SPLASH & TAB
   ============================================================ */
/* ============================================================
   AUTENTIKASI (Daftar / Masuk) — gerbang utama, data di perangkat ini
   Akun: localStorage 'navora:users' (kata sandi disimpan sebagai sidik jari singkat)
   Sesi: localStorage 'navora:session' = email pengguna yang sedang masuk
   ============================================================ */
const AUTH_USERS_KEY = 'navora:users';
const AUTH_SESSION_KEY = 'navora:session';
function authUsers() { const u = loadJSON(AUTH_USERS_KEY, []); return Array.isArray(u) ? u : []; }
function authHash(s) {
  let h = 5381; const str = String(s);
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return 'h' + h.toString(36);
}
/* Dua akun admin bawaan: Admin 1 = Hafsah, Admin 2 = Icha.
   Akun ini selalu ada di perangkat; pendaftar biasa selalu menjadi pengguna biasa. */
const ADMIN_SEED = [
  { name: 'Hafsah', email: 'hafsah', pass: 'Hafsah2026!', adminNo: 1 },
  { name: 'Icha', email: 'icha', pass: 'Icha2026!', adminNo: 2 },
];
function ensureAdminAccounts() {
  let users;
  try { users = authUsers(); } catch { return; }
  let changed = false;
  ADMIN_SEED.forEach(a => {
    const u = users.find(x => x && String(x.email || '').toLowerCase() === a.email);
    if (!u) {
      users.push({ name: a.name, email: a.email, pass: authHash(a.pass), at: Date.now(), role: 'admin', adminNo: a.adminNo });
      changed = true;
    } else if (String(u.role || '').toLowerCase() !== 'admin' || u.adminNo !== a.adminNo) {
      u.role = 'admin'; u.adminNo = a.adminNo; changed = true;
    }
  });
  // Hanya dua akun di atas yang menjadi admin; akun lain tetap pengguna biasa.
  users.forEach(u => {
    if (u && String(u.role || '').toLowerCase() === 'admin' && !ADMIN_SEED.some(a => a.email === String(u.email || '').toLowerCase())) {
      u.role = 'user'; delete u.adminNo; changed = true;
    }
  });
  if (changed) saveJSON(AUTH_USERS_KEY, users);
}
function authFind(email) {
  const e = String(email || '').trim().toLowerCase();
  return authUsers().find(u => u.email === e) || null;
}
function currentUser() {
  try { const e = localStorage.getItem(AUTH_SESSION_KEY); return e ? authFind(e) : null; } catch { return null; }
}
function setSession(email) {
  try { email ? localStorage.setItem(AUTH_SESSION_KEY, email) : localStorage.removeItem(AUTH_SESSION_KEY); } catch {}
}
function authMsg(which, text) {
  const el = which === 'up' ? $('#suMsg') : $('#siMsg');
  if (!el) return;
  el.hidden = !text;
  el.textContent = text || '';
}
function showAuthMode(mode) {
  const up = mode === 'signup';
  const si = $('#signinForm'), su = $('#signupForm');
  if (!si || !su) return;
  si.hidden = up; su.hidden = !up;
  $('#authTabIn').classList.toggle('is-active', !up);
  $('#authTabUp').classList.toggle('is-active', up);
  authMsg('in'); authMsg('up');
}
function syncUserUI(user) {
  const chip = $('#userChip');
  if (chip) chip.hidden = !user;
  if (!user) return;
  const name = user.name || user.email;
  const cn = $('#userChipName'); if (cn) cn.textContent = name;
  const av = $('#userChipAvatar'); if (av) av.textContent = name.trim().charAt(0).toUpperCase() || '?';
  const pn = $('#profileName'); if (pn) pn.textContent = name;
  const pe = $('#profileEmail'); if (pe) pe.textContent = user.email;
  if (!loadJSON('navora:name', '')) saveJSON('navora:name', name);
}
function enterApp(user) {
  if (!user) return;
  setSession(user.email);
  syncUserUI(user);
  if (typeof renderFlightCard === 'function') renderFlightCard();
  if (typeof renderHotels === 'function') renderHotels();
  if (typeof renderDepartures === 'function') renderDepartures();
  $('#splash').classList.add('is-hidden');
  $('#main').hidden = false;
  setTimeout(() => { if (map) map.invalidateSize(); }, 120);
}
function exitApp(notify) {
  if (notify) toast(t('toast.signedOut'));
  setSession(null);
  syncUserUI(null);
  $('#main').hidden = true;
  $('#splash').classList.remove('is-hidden');
  showAuthMode('signin');
  showTab('peta');
}
$$('.auth-tab').forEach(b => b.addEventListener('click', () => showAuthMode(b.dataset.authmode)));
$('#signupForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#suName').value.trim();
  const email = $('#suEmail').value.trim().toLowerCase();
  const pass = $('#suPass').value;
  if (!name || !email || !pass) return authMsg('up', t('auth.errFields'));
  if (authFind(email)) { authMsg('up', t('auth.errDup')); return; }
  const users = authUsers();
  users.push({ name, email, pass: authHash(pass), at: Date.now(), role: 'user' });
  saveJSON(AUTH_USERS_KEY, users);
  const user = authFind(email);
  enterApp(user);
  toast(fill(t('auth.welcome'), { n: name }));
});
$('#signinForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#siEmail').value.trim().toLowerCase();
  const pass = $('#siPass').value;
  if (!email || !pass) return authMsg('in', t('auth.errFields'));
  const user = authFind(email);
  if (!user || user.pass !== authHash(pass)) { authMsg('in', t('auth.errBad')); return; }
  enterApp(user);
  toast(fill(t('auth.welcome'), { n: user.name || user.email }));
});
const logoutTopBtn = $('#logoutBtnTop');
if (logoutTopBtn) logoutTopBtn.addEventListener('click', () => exitApp(true));

$$('.tab').forEach(tb => tb.addEventListener('click', () => showTab(tb.dataset.view)));
$$('.view').forEach(v => v.addEventListener('scroll', updateToTop, { passive: true }));
const toTopBtn = $('#toTop');
if (toTopBtn) toTopBtn.addEventListener('click', () => {
  const v = activeTabView();
  if (v) v.scrollTo({ top: 0, behavior: 'smooth' });
});
$('#bellBtn').addEventListener('click', () => toast(t('toast.noNotif')));
$('#themeBtn').addEventListener('click', () => {
  const on = !state.dark;
  applyDark(on);
  toast(on ? t('toast.darkOn') : t('toast.darkOff'));
});

/* ============================================================
   PETA
   ============================================================ */
let map = null;
const markers = {};
const TILES = {
  std: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  },
  topo: {
    url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)',
    maxZoom: 17,
  },
};
let tileLayer = null;

function destroyMap() {
  if (map) { map.remove(); map = null; }
  tileLayer = null;
  Object.keys(markers).forEach(k => delete markers[k]);
  const el = $('#map');
  if (el) el.innerHTML = '';
}

function flagIcon(key, active) {
  const c = COUNTRIES[key];
  return L.divIcon({
    className: 'navora-pin',
    html: `<div class="pin ${active ? 'is-active' : ''}"><span>${c.flag}</span></div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 34],
  });
}

function initMap() {
  destroyMap();
  if (typeof L === 'undefined') {
    $('#map').innerHTML = '<div style="height:100%;display:grid;place-items:center;color:#236e68;font-size:12px;text-align:center;padding:20px;line-height:1.6">Peta tidak dapat dimuat.<br>Periksa koneksi internet.</div>';
    return;
  }
  map = L.map('map', {
    center: [6, 108], zoom: 4, minZoom: 3, maxZoom: 11,
    zoomControl: false, attributionControl: true, zoomSnap: .25,
    scrollWheelZoom: false, tap: true,
  });
  tileLayer = L.tileLayer(TILES.std.url, {
    maxZoom: TILES.std.maxZoom,
    attribution: TILES.std.attribution,
  }).addTo(map);

  MAP_POINTS.forEach(p => {
    const c = COUNTRIES[p.key];
    const m = L.marker([p.lat, p.lng], { icon: flagIcon(p.key, p.key === state.map), keyboard: true })
      .addTo(map)
      .bindTooltip(`<div class="pin-temp">${c.flag} ${cname(c)} ${wxTemp(p.key)}°C</div>`, {
        permanent: false, direction: 'top', offset: [0, -34], opacity: 1, className: 'pin-tip',
      });
    m.on('click', () => selectCountry(p.key));
    m.on('mouseover', function () { this.openTooltip(); });
    m.on('mouseout', function () { this.closeTooltip(); });
    markers[p.key] = m;
  });

  setTimeout(() => {
    if (map) map.invalidateSize();
    const active = MAP_POINTS.find(p => p.key === state.map);
    if (active && map) map.panTo([active.lat, active.lng], { animate: true });
  }, 350);
}

function selectCountry(key) {
  if (!COUNTRIES[key]) return;
  state.map = key;
  const c = COUNTRIES[key];
  Object.entries(markers).forEach(([k, m]) => m.setIcon(flagIcon(k, k === key)));
  $('#mapCardName').textContent = cname(c);
  $('#mapCardTag').textContent = ctag(c);
  $('#mapCard img').src = c.img;
  $('#mapCard img').alt = cname(c);
  syncSaveButtons();
  clockTick();
  zoomToCountry(key);
  if (markers[key]) {
    markers[key].openTooltip();
    setTimeout(() => markers[key] && markers[key].closeTooltip(), 2200);
  }
}

/* Zoom minimum tiap negara dibuat besar agar peta langsung mendekat ke wilayah negara itu. */
const MAP_MIN_ZOOM = {
  indonesia: 5.25, thailand: 6, vietnam: 6, malaysia: 5.5, singapura: 11,
  filipina: 5.75, kamboja: 6.5, laos: 6, myanmar: 5.5, brunei: 10, timorleste: 8.5,
};
const MAP_MAX_ZOOM = 11;

function zoomToCountry(key) {
  const b = MAP_BOUNDS[key];
  if (!map || !b) return;
  if (state.tab !== 'peta') { setTimeout(() => zoomToCountry(key), 120); return; }
  const bounds = L.latLngBounds([[b[0], b[1]], [b[2], b[3]]]);
  const fit = map.getBoundsZoom(bounds, false, L.point(8, 8));
  const minZoom = MAP_MIN_ZOOM[key] || 6;
  const zoom = Math.min(Math.max(fit, minZoom), MAP_MAX_ZOOM);
  map.flyTo(bounds.getCenter(), zoom, { duration: .9 });
}

$('#mapCard').addEventListener('click', () => openDetail(state.map));
const mapSaveBtn = $('#mapSaveBtn');
if (mapSaveBtn) mapSaveBtn.addEventListener('click', e => { e.stopPropagation(); toggleSaved(state.map); });
const mapOpenBtn = $('#mapOpenBtn');
if (mapOpenBtn) mapOpenBtn.addEventListener('click', e => { e.stopPropagation(); openDetail(state.map); });
$('#mapCard').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(state.map); } });

$('#zoomIn').addEventListener('click', () => { if (map) map.zoomIn(); });
$('#zoomOut').addEventListener('click', () => { if (map) map.zoomOut(); });
$('#locateBtn').addEventListener('click', () => {
  if (!map) return;
  zoomToCountry(state.map);
  toast(fill(t('toast.locate'), { x: cname(COUNTRIES[state.map]) }));
});
$('#layersBtn').addEventListener('click', () => {
  if (!map) return;
  state.layerIndex = (state.layerIndex + 1) % 2;
  const spec = state.layerIndex ? TILES.topo : TILES.std;
  tileLayer = L.tileLayer(spec.url, { maxZoom: spec.maxZoom, attribution: spec.attribution }).addTo(map);
  tileLayer.on('load', () => { if (map) map.eachLayer(l => { if (l instanceof L.TileLayer && l !== tileLayer) map.removeLayer(l); }); });
  toast(state.layerIndex ? t('toast.simpleMap') : t('toast.stdMap'));
});

/* ---------- pencarian ---------- */
const searchInput = $('#searchInput');
const suggest = $('#suggest');

function renderSuggest(q) {
  const query = q.trim().toLowerCase();
  if (!query) { suggest.hidden = true; suggest.innerHTML = ''; return; }
  const hits = Object.values(COUNTRIES).filter(c =>
    c.name.toLowerCase().includes(query) ||
    c.nameEn.toLowerCase().includes(query) ||
    c.city.toLowerCase().includes(query) ||
    c.tag.toLowerCase().includes(query) ||
    c.tagEn.toLowerCase().includes(query)
  );
  suggest.hidden = false;
  suggest.innerHTML = hits.length
    ? hits.map(c => `<button data-go="${Object.keys(COUNTRIES).find(k => COUNTRIES[k] === c)}"><span class="flag-sm">${c.flag}</span> ${cname(c)}<small>${c.city} · ${c.temp}°C</small></button>`).join('')
    : `<div class="empty">${fill(t('toast.emptyResult'), { q: q.replace(/[<>&]/g, '') })}</div>`;
}

searchInput.addEventListener('input', e => renderSuggest(e.target.value));
searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) renderSuggest(searchInput.value); });
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { searchInput.value = ''; suggest.hidden = true; searchInput.blur(); }
  if (e.key === 'Enter') {
    const first = $('#suggest button');
    if (first) first.click();
  }
});
suggest.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  const key = b.dataset.go;
  selectCountry(key);
  suggest.hidden = true;
  searchInput.value = cname(COUNTRIES[key]);
  openDetail(key);
});
document.addEventListener('click', e => {
  if (!e.target.closest('.map-search')) suggest.hidden = true;
});

$$('#mapChips .chip').forEach(chip => chip.addEventListener('click', () => {
  $$('#mapChips .chip').forEach(c => c.classList.remove('is-active'));
  chip.classList.add('is-active');
  const rawType = chip.dataset.chip;
  const type = ['semua', 'negara', 'destinasi'].includes(rawType) ? rawType : 'semua';
  if (type === 'semua' || type === 'negara') {
    if (map) map.flyTo([4.5, 108], 4, { duration: .7 });
  } else {
    if (map) map.flyTo([10, 105], 5, { duration: .7 });
  }
  Object.values(markers).forEach(m => m.setOpacity(1));
  toast(type === 'semua' ? t('toast.allDest') : fill(t('toast.showing'), { x: chip.textContent.trim().toLowerCase() }));
}));

/* ============================================================
   EKSPLORASI
   ============================================================ */
function renderExplore() {
  $('#destGrid').innerHTML = Object.entries(COUNTRIES).map(([k, c]) => `
    <button class="dest" data-go="${k}">
      <span class="dest__flag">${c.flag}</span>
      <span class="dest__rating"><svg><use href="#ic-star"/></svg> ${(4.4 + (c.temp % 5) / 10).toFixed(1)}</span>
      <span class="dest__body">
        <strong>${cname(c)}</strong>
        <span>${esc(c.popCity)}</span>
      </span>
      <span class="dest__temp">${wxTemp(k)}°C</span>
    </button>`).join('');

  $('#destCount').textContent = `${Object.keys(COUNTRIES).length} ${t('exp.countries')}`;

  $('#cityRow').innerHTML = POPULAR_CITIES.map(({ key }) => {
    const c = COUNTRIES[key];
    return `
    <button class="city" data-wcity="${key}">
      <span class="flag-sm">${c.flag}</span>
      <b>${esc(c.popCity)}</b>
      <span>${cname(c)}</span>
      <span class="city__temp">${wxTemp(key)}°C</span>
    </button>`;
  }).join('');
}

$('#destGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) openDetail(b.dataset.go);
});
$('#cityRow').addEventListener('click', e => {
  const b = e.target.closest('[data-wcity]');
  openWeather(b ? b.dataset.wcity : featureKey());
});
$('#featureCard').addEventListener('click', () => openDetail(featureKey()));
$('#featureCard').addEventListener('keydown', e => { if (e.key === 'Enter') openDetail(featureKey()); });
$('#featureDots').addEventListener('click', e => {
  const dot = e.target.closest('[data-feature]');
  if (!dot) return;
  e.stopPropagation();
  state.feature = +dot.dataset.feature;
  renderFeature();
});
$('#worldClock').addEventListener('click', e => {
  const b = e.target.closest('[data-wc]');
  if (!b) return;
  showTab('peta');
  selectCountry(b.dataset.wc);
});
$('#exploreFilter').addEventListener('click', () => toast(t('toast.filterSoon')));
/* ============================================================
   PENCARIAN EKSPLORASI — budaya, wisata, kuliner, kota, negara
   Satu pencarian dari data GUIDE semua negara + data COUNTRIES.
   Contoh: "budaya dan wisata di kuala lumpur" langsung ketemu.
   ============================================================ */
function exsNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
const EXS_STOP = new Set(['dan', 'di', 'ke', 'dari', 'yang', 'untuk', 'dengan', 'adalah', 'ini', 'itu', 'the', 'of', 'in', 'and', 'a', 'an', 'at', 'to']);
const EXS_INTENT = {
  budaya: 'budaya', culture: 'budaya', kuliner: 'kuliner', food: 'kuliner', culinary: 'kuliner', makanan: 'kuliner',
  bahasa: 'bahasa', language: 'bahasa', oleh: 'oleh', souvenir: 'oleh',
  wisata: 'any', destinasi: 'any', destination: 'any', tempat: 'any', pantai: 'any', beach: 'any',
  gunung: 'any', mountain: 'any', alam: 'any', nature: 'any', sejarah: 'any', history: 'any',
  kota: 'any', city: 'any', negara: 'any', country: 'any',
  fakta: 'fakta', menarik: 'fakta', fact: 'fakta', facts: 'fakta', fun: 'fakta', interesting: 'fakta',
  mata: 'cur', uang: 'cur', currency: 'cur', currencies: 'cur', kurs: 'cur', money: 'cur'
};
let EXS_INDEX = null;
function exsBuildIndex() {
  if (EXS_INDEX) return EXS_INDEX;
  const out = [];
  Object.entries(COUNTRIES).forEach(([key, c]) => {
    const g = (typeof GUIDE !== 'undefined' && GUIDE[key]) || {};
    out.push({
      type: 'country', key, name: cname(c), group: '', city: c.city || '', img: c.img,
      kuliner: '', budaya: '', bahasa: g.lang || '', oleh: '',
      fakta: [g.fact, g.cityFact, c.about].filter(Boolean).join(' '),
      cur: g.cur ? [g.cur.name, g.cur.code, g.cur.sym, g.cur.note].filter(Boolean).join(' · ') : '',
      body: [c.about, g.fact, g.cityFact, g.lang, c.tag].filter(Boolean).join(' ')
    });
    (g.groups || []).forEach(gr => {
      if (Array.isArray(gr.rows) && gr.rows.length) {
        gr.rows.forEach(r => out.push({
          type: 'row', key, name: r[0] || '', group: gr.t || '', city: '', img: c.img,
          kuliner: r[1] || '', budaya: r[2] || '', bahasa: r[3] || '', oleh: r[4] || '',
          body: [r[1], r[2], r[3], r[4]].filter(Boolean).join(' ')
        }));
      } else {
        (gr.facts || []).forEach(f => out.push({
          type: 'fact', key, name: f[0] || '', group: gr.t || '', city: '', img: c.img,
          kuliner: '', budaya: '', bahasa: '', oleh: '', fakta: f[1] || '', cur: '', body: f[1] || ''
        }));
      }
    });
  });
  EXS_INDEX = out;
  return out;
}
function exsSearch(q) {
  const words = exsNorm(q).split(/[^a-z0-9]+/).filter(Boolean);
  const tokens = [], intents = [];
  words.forEach(w => {
    if (EXS_STOP.has(w)) return;
    if (EXS_INTENT[w]) intents.push(EXS_INTENT[w]); else tokens.push(w);
  });
  const scored = [];
  exsBuildIndex().forEach(it => {
    const c = COUNTRIES[it.key] || {};
    const name = exsNorm(it.name), grp = exsNorm(it.group), body = exsNorm(it.body);
    const ctry = exsNorm([c.name, c.nameEn, c.city, c.popCity, it.city, it.name, it.group].filter(Boolean).join(' '));
    let s = 0, hit = 0;
    tokens.forEach(tok => {
      let m = false;
      if (name.includes(tok)) { s += 6; m = true; }
      if (ctry.includes(tok)) { s += 4; m = true; }
      if (grp.includes(tok)) { s += 2; m = true; }
      if (body.includes(tok)) { s += 1; m = true; }
      if (m) hit++;
    });
    intents.forEach(f => { if (f === 'any') s += 0.5; else if (it[f]) s += 2; });
    if (it.type === 'row' && it.kuliner) s += 0.3;
    let ok;
    if (tokens.length >= 2) ok = hit >= tokens.length - 1;
    else if (tokens.length === 1) ok = hit === 1;
    else ok = intents.some(f => f === 'any' || it[f]);
    if (ok) scored.push({ it, s });
  });
  scored.sort((a, b) => b.s - a.s || String(a.it.name).localeCompare(String(b.it.name)));
  return { list: scored.slice(0, 24).map(x => x.it), tokens };
}
function exsMark(text, tokens) {
  let out = esc(text);
  tokens.forEach(tok => {
    if (tok.length < 3) return;
    out = out.replace(new RegExp('(' + tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
  });
  return out;
}
function exsCard(it, tokens) {
  const c = COUNTRIES[it.key] || {};
  const typeLabel = it.type === 'country' ? t('exs.country') : t('exs.region');
  const fields = [['kuliner', t('exs.kuliner')], ['budaya', t('exs.budaya')], ['bahasa', t('exs.bahasa')], ['oleh', t('exs.oleh')], ['cur', t('gd.currency')]]
    .filter(([f]) => it[f])
    .map(([f, label]) => `<div class="exs-field"><small>${label}</small><p>${exsMark(it[f], tokens)}</p></div>`).join('');
  const snippet = it.type !== 'row' ? `<p class="exs-snippet">${exsMark(it.body, tokens)}</p>` : '';
  return `<article class="exs-card">
    <div class="exs-card__img"><img loading="lazy" src="${esc(it.img || '')}" alt="${esc(it.name)}"><span class="exs-flag">${c.flag || ''}</span><span class="exs-type">${esc(typeLabel)}</span></div>
    <div class="exs-card__body">
      <h4>${exsMark(it.name, tokens)}</h4>
      <p class="exs-meta">${esc(c.flag || '')} ${esc(cname(c) || it.key)}${it.group ? ' · ' + esc(it.group) : ''}</p>
      ${snippet}${fields}
      <button type="button" class="exs-open" data-exs-open="${esc(it.key)}">${esc(t('exs.detail'))} →</button>
    </div>
  </article>`;
}
const exsInput = $('#expSearchInput'), exsBox = $('#expSearchResults'), exsGrid = $('#expSearchGrid'),
  exsCount = $('#expSearchCount'), exsEmpty = $('#expSearchEmpty'), exsClear = $('#expSearchClear');
let exsTimer = null;
function exsRun() {
  const q = exsInput.value.trim();
  exsClear.hidden = !q;
  if (!q) { exsBox.hidden = true; exsGrid.innerHTML = ''; return; }
  const { list, tokens } = exsSearch(q);
  const cleanQ = q.replace(/[<>&"]/g, '');
  exsBox.hidden = false;
  exsCount.textContent = fill(t('exs.showing'), { n: list.length, q: cleanQ });
  exsGrid.innerHTML = list.map(it => exsCard(it, tokens)).join('');
  exsEmpty.hidden = list.length > 0;
  if (!list.length) exsEmpty.innerHTML = esc(fill(t('exs.empty'), { q: cleanQ })) + '<br><small>' + esc(t('exs.try')) + '</small>';
}
if (exsInput) {
  exsInput.addEventListener('input', () => { clearTimeout(exsTimer); exsTimer = setTimeout(exsRun, 160); });
  exsInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') { exsInput.value = ''; exsRun(); }
    if (e.key === 'Enter') { exsRun(); const b = $('#expSearchResults'); if (b && !b.hidden) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  exsClear.addEventListener('click', () => { exsInput.value = ''; exsRun(); exsInput.focus(); });
  $('#expSearchChips').addEventListener('click', e => {
    const b = e.target.closest('[data-exs-chip]'); if (!b) return;
    exsInput.value = b.dataset.exsChip; exsRun(); exsInput.focus();
  });
  exsGrid.addEventListener('click', e => {
    const b = e.target.closest('[data-exs-open]'); if (!b) return;
    openDetail(b.dataset.exsOpen);
  });
}

/* ============================================================
   ENSIKLOPEDIA ASEAN
   ============================================================ */
const GUIDE_FLAG = { timorleste: '🇹🇱' };
const guideFlag = k => (COUNTRIES[k] ? COUNTRIES[k].flag : GUIDE_FLAG[k] || '🏳️');
const guideName = k => (COUNTRIES[k] ? cname(COUNTRIES[k]) : 'Timor-Leste');

/* Bahasa untuk suara otomatis tiap negara. */
const GUIDE_LANG = {
  indonesia: ['id-ID', 'Bahasa Indonesia'],
  thailand: ['th-TH', 'Bahasa Thailand'],
  vietnam: ['vi-VN', 'Bahasa Vietnam'],
  malaysia: ['ms-MY', 'Bahasa Melayu'],
  singapura: ['en-SG', 'Bahasa Inggris'],
  filipina: ['fil-PH', 'Bahasa Filipino'],
  kamboja: ['km-KH', 'Bahasa Khmer'],
  laos: ['lo-LA', 'Bahasa Lao'],
  myanmar: ['my-MM', 'Bahasa Burma'],
  brunei: ['ms-MY', 'Bahasa Melayu'],
  timorleste: ['pt-PT', 'Bahasa Portugis'],
};
const guideLang = k => GUIDE_LANG[k] || GUIDE_LANG.indonesia;

let guidePlayer = null;
function guideStopAudio() {
  if (guidePlayer) { guidePlayer.pause(); guidePlayer = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  $$('.gd-audio.is-on').forEach(x => x.classList.remove('is-on'));
}

/* Suara otomatis: pilih suara yang benar-benar sesuai bahasa teks.
   Jangan pakai suara Indonesia untuk teks Inggris, dsb. */
let voiceCache = [];
function refreshVoices() {
  if (!('speechSynthesis' in window)) return [];
  try {
    const v = speechSynthesis.getVoices() || [];
    if (v.length) voiceCache = v;
  } catch {}
  return voiceCache;
}
if ('speechSynthesis' in window) {
  refreshVoices();
  if (typeof speechSynthesis.addEventListener === 'function') {
    speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }
  speechSynthesis.onvoiceschanged = refreshVoices;
}
const VOICE_BASE = { fil: 'fil', tl: 'fil' };
const normLang = s => String(s || '').toLowerCase().replace('_', '-');
function voiceScore(v, code) {
  const want = normLang(code);
  const vl = normLang(v.lang);
  const wb = VOICE_BASE[want.split('-')[0]] || want.split('-')[0];
  const vb = VOICE_BASE[vl.split('-')[0]] || vl.split('-')[0];
  if (!wb || !vb) return 0;
  if (vl === want) return 100;
  if (vb === wb) return 70;
  if (wb === 'ms' && vb === 'id') return 35;
  return 0;
}
function voiceQuality(v) {
  const n = String(v.name || '').toLowerCase();
  let s = 0;
  if (/google|natural|neural/.test(n)) s += 8;
  else if (/online|premium|enhanced|siri/.test(n)) s += 5;
  if (v.localService === false) s += 2;
  if (v.default) s += 1;
  return s;
}
const SPEAK_RATE = { id: .94, en: .94, ms: .9, fil: .9, vi: .88, pt: .9, th: .82, km: .82, lo: .82, my: .8 };
function speakText(text, code, opts = {}) {
  if (!('speechSynthesis' in window)) { toast(t('toast.noVoice')); return false; }
  const clean = String(text || '').trim();
  if (!clean) return false;
  if (!opts.keep) guideStopAudio();
  const voices = refreshVoices();
  const best = voices.map(v => ({ v, s: voiceScore(v, code) })).filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s || voiceQuality(b.v) - voiceQuality(a.v))[0];
  if (!best) { toast(opts.missing || t('gd.voiceMissing')); return false; }
  const u = new SpeechSynthesisUtterance(clean);
  u.voice = best.v;
  u.lang = best.v.lang || code;
  const base = normLang(code).split('-')[0];
  u.rate = opts.rate || SPEAK_RATE[base] || .9;
  u.pitch = 1;
  u.volume = 1;
  if (opts.btn) {
    opts.btn.classList.add('is-on');
    const off = () => opts.btn.classList.remove('is-on');
    u.onend = off;
    u.onerror = off;
  }
  speechSynthesis.cancel();
  setTimeout(() => {
    try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch {}
  }, 60);
  return true;
}

function guideSpeak(text, countryKey, btn) {
  const [code] = guideLang(countryKey);
  speakText(text, code, { btn });
}

function guidePlay(url, btn) {
  guideStopAudio();
  const a = new Audio(url);
  guidePlayer = a;
  btn.classList.add('is-on');
  a.onended = guideStopAudio;
  a.onerror = () => { btn.classList.remove('is-on'); toast(t('gd.audioFail')); };
  a.play().catch(() => { btn.classList.remove('is-on'); toast(t('gd.audioFail')); });
}

/* Isi tambahan dari admin (foto kuliner, tradisi, oleh-oleh, bahasa). */
let gEntries = [];
let wPlaces = [];
async function loadGuideEntries() {
  if (!sb) return;
  const { data } = await sb.from('guide_entries').select('*').order('created_at', { ascending: false });
  gEntries = data || [];
  renderGuide();
  if (state.detail) renderDetailCulture(state.detail);
}
async function loadWisataPlaces() {
  if (!sb) return;
  const { data, error } = await sb.from('wisata_places').select('*').order('created_at', { ascending: false });
  if (error) return;
  wPlaces = data || [];
  // Gabungkan ke window.WISATA agar tampil di detail, foto admin, dan panel wisata.
  if (!window.WISATA) window.WISATA = {};
  wPlaces.forEach(w => {
    const key = w.country_key;
    if (!window.WISATA[key]) window.WISATA[key] = [];
    if (window.WISATA[key].some(x => x.id === w.id)) return;
    window.WISATA[key].push({ id: w.id, name: w.name, city: w.city || '', desc: w.desc || '', fact: w.fact || '', photo_url: w.photo_url || '', _db: true });
  });
  if (state.detail) renderDetailWisata(state.detail);
  if (typeof admRenderWisataList === 'function') admRenderWisataList();
}

const CULTURE_SECTIONS = [
  ['food', 'gd.adminFood'], ['tradition', 'gd.adminTradition'],
  ['gift', 'gd.adminGift'], ['language', 'gd.adminLang'],
];

/* Ikon SVG per negara: main (judul), culture, food, gift. Teks tidak berubah. */
const ICONS_RAW = {
thailand:{main:'<circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#1E40AF" stroke-width="2"/><path d="M32 13L35 19H29L32 13Z" fill="#F59E0B"/><path d="M22 22C26 20 38 20 42 22L39 27H25L22 22Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.2"/><path d="M18 29C23 27 41 27 46 29L43 35H21L18 29Z" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/><rect x="20" y="35" width="24" height="7" rx="1.5" fill="#FEF3C7" stroke="#B45309" stroke-width="1.2"/><path d="M13 44H51" stroke="#1E40AF" stroke-width="3" stroke-linecap="round"/>',culture:'<path d="M7 16H21L19 22H9L7 16Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/><circle cx="14" cy="12" r="4" fill="#F59E0B"/><path d="M14 5V8" stroke="#EA580C" stroke-width="2" stroke-linecap="round"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M9 14C9.5 11 12 10 14 11.5C16 13 18.5 12 19 14" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"/>',gift:'<rect x="5" y="10" width="18" height="13" rx="2" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/><path d="M4 8H24V11H4V8Z" fill="#3B82F6"/><path d="M14 8V23" stroke="#1D4ED8" stroke-width="2"/>'},
indonesia:{main:'<circle cx="32" cy="32" r="30" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/><path d="M26 20H38L36 25H28L26 20Z" fill="#B45309"/><path d="M21 26H43L41 31H23L21 26Z" fill="#D97706"/><path d="M15 32H49L47 38H17L15 32Z" fill="#92400E"/><path d="M12 44H52" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>',culture:'<circle cx="14" cy="14" r="11" stroke="#7C3AED" stroke-width="2" fill="#F5F3FF"/><circle cx="14" cy="14" r="4" fill="#A78BFA"/><path d="M14 3V7M14 21V25M3 14H7M21 14H25" stroke="#7C3AED" stroke-width="2" stroke-linecap="round"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#F59E0B"/><path d="M9 10C9 8.5 10.5 7.5 10.5 6M14 10C14 8.5 15.5 7.5 15.5 6M19 10C19 8.5 20.5 7.5 20.5 6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round"/>',gift:'<rect x="5" y="11" width="18" height="12" rx="2" fill="#ECFDF5" stroke="#059669" stroke-width="2"/><path d="M4 8H24V11H4V8Z" fill="#10B981"/><path d="M14 8V23" stroke="#059669" stroke-width="2"/>'},
vietnam:{main:'<circle cx="32" cy="32" r="30" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/><path d="M32 16L15 33H49L32 16Z" fill="#FDE68A" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/><path d="M32 16V33" stroke="#D97706" stroke-width="1.5"/><path d="M16 42L24 36L31 42L39 35L48 42" stroke="#0D9488" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 45H50" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>',culture:'<path d="M14 4V7" stroke="#DC2626" stroke-width="2" stroke-linecap="round"/><rect x="7" y="7" width="14" height="14" rx="5" fill="#FEF3C7" stroke="#DC2626" stroke-width="2"/><path d="M14 7V21M7 14H21" stroke="#F59E0B" stroke-width="1.5"/><path d="M14 21V24" stroke="#DC2626" stroke-width="2" stroke-linecap="round"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M8.5 14C9.5 11.5 12 11 14 12.5C16 14 18.5 12.5 19.5 14" stroke="#FEF9C3" stroke-width="2" stroke-linecap="round"/><circle cx="16.5" cy="11" r="1.5" fill="#16A34A"/>',gift:'<path d="M7 11H21L19.5 22H8.5L7 11Z" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/><path d="M10 11V8C10 6.3 11.8 5 14 5C16.2 5 18 6.3 18 8V11" stroke="#92400E" stroke-width="2"/><circle cx="14" cy="16.5" r="2" fill="#78350F"/>'},
malaysia:{main:'<circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/><rect x="21" y="18" width="7" height="28" rx="1" fill="#3B82F6"/><rect x="36" y="18" width="7" height="28" rx="1" fill="#3B82F6"/><path d="M24.5 12L26.5 18H22.5L24.5 12Z" fill="#1D4ED8"/><path d="M39.5 12L41.5 18H37.5L39.5 12Z" fill="#1D4ED8"/><rect x="28" y="29" width="8" height="3" fill="#FACC15"/><path d="M14 46H50" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>',culture:'<path d="M14 4C18 8 22 10 24 14C20 15 17 17 14 24C11 17 8 15 4 14C6 10 10 8 14 4Z" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" stroke-linejoin="round"/><circle cx="14" cy="14" r="2.5" fill="#F59E0B"/>',food:'<path d="M5 15H23C23 19.4183 19.4183 23 15 23H13C8.58172 23 5 19.4183 5 15Z" fill="#16A34A"/><path d="M9 15C9 11.5 11.2 9 14 9C16.8 9 19 11.5 19 15H9Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="16.5" cy="13" r="2" fill="#DC2626"/>',gift:'<rect x="6" y="10" width="16" height="13" rx="2" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><path d="M10 10V8C10 6.34315 11.3431 5 13 5H15C16.6569 5 18 6.34315 18 8V10" stroke="#D97706" stroke-width="2"/><circle cx="14" cy="16" r="2" fill="#B45309"/>'},
singapura:{main:'<circle cx="32" cy="32" r="30" fill="#FFF1F2" stroke="#E11D48" stroke-width="2"/><rect x="16" y="24" width="6" height="18" rx="1" fill="#FB7185"/><rect x="24" y="18" width="7" height="24" rx="1" fill="#E11D48"/><path d="M34 22C40 22 45 25 48 28H34V22Z" fill="#F43F5E"/><rect x="34" y="28" width="12" height="14" rx="1" fill="#FDA4AF"/><path d="M13 44H51" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>',culture:'<path d="M14 4V7" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/><ellipse cx="14" cy="15" rx="8" ry="7" fill="#FFE4E6" stroke="#E11D48" stroke-width="2"/><path d="M14 8V22M8 15H20" stroke="#FB7185" stroke-width="1.5"/><path d="M11 22L10 25M17 22L18 25" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#F97316"/><path d="M8 14C8 10.6863 10.6863 8 14 8C17.3137 8 20 10.6863 20 14" stroke="#E11D48" stroke-width="2"/><circle cx="14" cy="11" r="2" fill="#FACC15"/>',gift:'<rect x="6" y="9" width="16" height="14" rx="3" fill="#FFF1F2" stroke="#E11D48" stroke-width="2"/><path d="M9 14H19" stroke="#FB7185" stroke-width="2" stroke-linecap="round"/><circle cx="14" cy="18.5" r="1.5" fill="#E11D48"/>'},
filipina:{main:'<circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/><circle cx="32" cy="27" r="7" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5"/><path d="M32 14V18M32 36V40M19 27H23M41 27H45M23 18L26 21M38 33L41 36M41 18L38 21M26 33L23 36" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/><path d="M14 44C19 41 25 45 32 42C39 39 45 44 50 42" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>',culture:'<circle cx="14" cy="14" r="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><path d="M14 8L15.8 12.2L20 14L15.8 15.8L14 20L12.2 15.8L8 14L12.2 12.2L14 8Z" fill="#EF4444"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M9 14C9.5 11.5 12 10.5 14 12C16 13.5 18.5 12 19 14" stroke="#FEF08A" stroke-width="2" stroke-linecap="round"/>',gift:'<ellipse cx="14" cy="14.5" rx="7" ry="8.5" fill="#FDE047" stroke="#EAB308" stroke-width="2"/><path d="M14 6C15.5 4 17.5 4 18.5 5.5" stroke="#16A34A" stroke-width="2" stroke-linecap="round"/>'},
kamboja:{main:'<circle cx="32" cy="32" r="30" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/><path d="M32 14L35 23H29L32 14Z" fill="#B45309"/><rect x="27" y="23" width="10" height="19" fill="#D97706"/><path d="M21 20L23.5 26H18.5L21 20Z" fill="#B45309"/><rect x="17" y="26" width="10" height="16" fill="#F59E0B"/><path d="M43 20L45.5 26H40.5L43 20Z" fill="#B45309"/><rect x="37" y="26" width="10" height="16" fill="#F59E0B"/><path d="M13 44H51" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>',culture:'<circle cx="14" cy="14" r="11" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><path d="M14 7L17 12L14 16L11 12L14 7Z" fill="#F59E0B"/><path d="M8 18C10.5 16 17.5 16 20 18" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M8.5 14C8.5 11.2 11 9 14 9C17 9 19.5 11.2 19.5 14" fill="#FDE68A"/><circle cx="14" cy="11.5" r="1.5" fill="#16A34A"/>',gift:'<rect x="5" y="6" width="18" height="16" rx="2" fill="#FFF1F2" stroke="#DC2626" stroke-width="2"/><path d="M11 6V22M17 6V22M5 11H23M5 17H23" stroke="#FB7185" stroke-width="1.5"/>'},
laos:{main:'<circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/><path d="M32 13L36 22H28L32 13Z" fill="#F59E0B"/><rect x="25" y="22" width="14" height="5" rx="2" fill="#FBBF24"/><rect x="21" y="27" width="22" height="6" rx="2" fill="#D97706"/><rect x="17" y="33" width="30" height="8" rx="2" fill="#B45309"/><path d="M13 44H51" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>',culture:'<rect x="5" y="5" width="18" height="18" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><path d="M14 8L19 14L14 20L9 14L14 8Z" fill="#F59E0B"/><circle cx="14" cy="14" r="2" fill="#FFFFFF"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M9 14C9 11.2 11.2 9 14 9C16.8 9 19 11.2 19 14" fill="#FDE68A"/><circle cx="12" cy="12" r="1.5" fill="#16A34A"/>',gift:'<path d="M7 11H21L19.5 22H8.5L7 11Z" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/><path d="M10 11V8C10 6.3 11.8 5 14 5C16.2 5 18 6.3 18 8V11" stroke="#92400E" stroke-width="2"/><circle cx="14" cy="16.5" r="2" fill="#B45309"/>'},
myanmar:{main:'<circle cx="32" cy="32" r="30" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2"/><path d="M32 12L35 20H29L32 12Z" fill="#F59E0B"/><path d="M25 20H39L41 28H23L25 20Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.2"/><path d="M20 28H44L46 37H18L20 28Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.2"/><rect x="16" y="37" width="32" height="5" rx="1" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.2"/><path d="M13 44H51" stroke="#CA8A04" stroke-width="3" stroke-linecap="round"/>',culture:'<circle cx="14" cy="14" r="10" fill="#FEF9C3" stroke="#EAB308" stroke-width="2"/><path d="M14 8L15.8 12.2L20 14L15.8 15.8L14 20L12.2 15.8L8 14L12.2 12.2L14 8Z" fill="#F59E0B"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#16A34A"/><path d="M9 14C9.8 11.5 12 11 14 12.5C16 14 18.2 12.5 19 14" stroke="#FEF08A" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="#F59E0B"/>',gift:'<rect x="6" y="8" width="16" height="14" rx="3" fill="#ECFDF5" stroke="#059669" stroke-width="2"/><path d="M14 11L17.5 15L14 19L10.5 15L14 11Z" fill="#34D399" stroke="#059669" stroke-width="1.2"/>'},
brunei:{main:'<circle cx="32" cy="32" r="30" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2"/><path d="M32 13V18" stroke="#CA8A04" stroke-width="2" stroke-linecap="round"/><path d="M20 34C20 25 25.4 19 32 19C38.6 19 44 25 44 34H20Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5"/><rect x="17" y="34" width="30" height="9" rx="1.5" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/><path d="M13 45H51" stroke="#CA8A04" stroke-width="3" stroke-linecap="round"/>',culture:'<rect x="5" y="5" width="18" height="18" rx="4" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/><path d="M14 8L18 14L14 20L10 14L14 8Z" fill="#FACC15" stroke="#A16207" stroke-width="1.2"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#F59E0B"/><path d="M9 14C9 11.2 11.2 9 14 9C16.8 9 19 11.2 19 14" fill="#FEF3C7"/><circle cx="15.5" cy="12" r="1.5" fill="#D97706"/>',gift:'<rect x="5" y="10" width="18" height="13" rx="2" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2"/><path d="M4 8H24V11H4V8Z" fill="#FACC15"/><path d="M14 8V23" stroke="#A16207" stroke-width="2"/>'},
timorleste:{main:'<circle cx="32" cy="32" r="30" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/><path d="M24 18L25.8 22.2L30.3 22.6L26.9 25.6L27.9 30L24 27.6L20.1 30L21.1 25.6L17.7 22.6L22.2 22.2L24 18Z" fill="#FACC15"/><path d="M14 43L27 31L37 39L45 32L51 43H14Z" fill="#DC2626"/><path d="M14 45H50" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>',culture:'<rect x="5" y="5" width="18" height="18" rx="3" fill="#FFF1F2" stroke="#DC2626" stroke-width="2"/><path d="M5 11H23M5 17H23" stroke="#F59E0B" stroke-width="2"/><path d="M14 7L17 11L14 15L11 11L14 7Z" fill="#DC2626"/>',food:'<path d="M5 14H23C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14Z" fill="#EA580C"/><path d="M9 14C9 11.2 11.2 9 14 9C16.8 9 19 11.2 19 14" fill="#FDE68A"/><circle cx="14" cy="11.5" r="1.5" fill="#DC2626"/>',gift:'<path d="M7 11H21L19.5 22H8.5L7 11Z" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/><path d="M10 11V8C10 6.3 11.8 5 14 5C16.2 5 18 6.3 18 8V11" stroke="#92400E" stroke-width="2"/><circle cx="14" cy="16.5" r="2" fill="#78350F"/>'}
};
function cvi(key, kind){
  const c = ICONS_RAW[key]; if(!c || !c[kind]) return '';
  const vb = kind === 'main' ? '0 0 64 64' : '0 0 28 28';
  const cls = kind === 'main' ? 'cvi cvi--main' : 'cvi';
  return '<svg class="'+cls+'" viewBox="'+vb+'" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'+c[kind]+'</svg>';
}
function cviForSection(key, section){
  if(section === 'food') return cvi(key, 'food');
  if(section === 'tradition') return cvi(key, 'culture');
  if(section === 'gift') return cvi(key, 'gift');
  return '';
}

/* Isi tambahan dari admin (foto & audio). Dipakai di Ensiklopedia dan detail negara. */
function adminEntriesHtml(countryKey) {
  const extra = gEntries.filter(e => e.country_key === countryKey);
  if (!extra.length) return '';
  const langLabel = guideLang(countryKey)[1];
  return CULTURE_SECTIONS.map(([section, labelKey]) => {
    const list = extra.filter(e => e.section === section);
    if (!list.length) return '';
    const isLang = section === 'language';
    const tip = isLang ? `<p class="gd-note gd-note--top">${t('gd.listenTip')}</p>` : '';
    const cards = list.map(e => {
      const photo = e.photo_url ? `<img src="${esc(e.photo_url)}" alt="${esc(e.title)}" loading="lazy">` : '';
      const body = e.body ? `<p>${esc(e.body)}</p>` : '';
      if (isLang) {
        const attr = e.audio_url
          ? `data-gaudio="${esc(e.audio_url)}"`
          : `data-gspeak="${esc(e.title)}" data-glang="${esc(e.country_key)}"`;
        return `<article class="gd-admin gd-admin--lang">
          ${photo}
          <div>
            <h5>${esc(e.title)}</h5>
            ${body}
            <button class="gd-audio" type="button" ${attr}><svg><use href="#ic-speaker"/></svg> ${t('gd.listen')}</button>
          </div>
        </article>`;
      }
      return `<article class="gd-admin">
        ${photo}
        <div><h5>${esc(e.title)}</h5>${body}</div>
      </article>`;
    }).join('');
    const secIcon = cviForSection(countryKey, section);
    return `<section class="gd-group">
      <header>${secIcon ? `<span class="gd-group__ic">${secIcon}</span>` : ''}<h4>${t(labelKey)}</h4>${isLang ? `<span>${langLabel}</span>` : ''}</header>
      ${tip}
      <div class="gd-admin-list">${cards}</div>
    </section>`;
  }).join('');
}

function renderDetailCulture(key) {
  const box = $('#detailCulture');
  if (!box) return;
  const k = key || state.detail;
  const html = k ? adminEntriesHtml(k) : '';
  box.hidden = !html;
  box.innerHTML = html
    ? `<h3 class="detail-h detail-h--sec detail-h--culture"><span>${esc(fill(t('detail.localCulture'), { c: guideName(k) }))}</span></h3>${html}`
    : '';
}

function renderGuideChips() {
  const box = $('#guideChips');
  if (!box) return;
  box.hidden = state.guideTab !== 'negara';
  if (box.hidden) { box.innerHTML = ''; return; }
  box.innerHTML = Object.keys(GUIDE).map(k => `
    <button class="chip ${k === state.guide ? 'is-active' : ''}" data-gcountry="${k}">
      <span class="flag-sm">${guideFlag(k)}</span> ${guideName(k)}
    </button>`).join('');
}

function iconSvg(name) { return `<svg><use href="#ic-${name}"/></svg>`; }

function splitItems(v) {
  return String(v || '').split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

function factCardsHtml(g) {
  const cards = [];
  if (g.fact) cards.push(`<article class="fact-card fact-card--country">
    <span class="fact-card__ic">${iconSvg('star')}</span>
    <div><small>${t('gd.fact')}</small><p>${esc(g.fact)}</p></div>
  </article>`);
  if (g.cityFact) cards.push(`<article class="fact-card fact-card--city">
    <span class="fact-card__ic">${iconSvg('pin')}</span>
    <div><small>${t('gd.cityFact')}</small><p>${esc(g.cityFact)}</p></div>
  </article>`);
  return cards.length ? `<div class="fact-row">${cards.join('')}</div>` : '';
}

function infoGridHtml(g) {
  const parts = [];
  if (g.lang) parts.push(`<article class="info-card">
    <span class="info-card__ic">${iconSvg('lang')}</span>
    <small>${t('gd.lang')}</small><p>${esc(g.lang)}</p>
  </article>`);
  if (g.cur) parts.push(`<article class="info-card info-card--money">
    <span class="info-card__sym">${esc(g.cur.sym)}</span>
    <small>${t('gd.currency')}</small>
    <p><b>${esc(g.cur.code)}</b> · ${esc(g.cur.name)}</p>
    <span class="info-card__note">${esc(g.cur.note || '')}</span>
  </article>`);
  return parts.length ? `<div class="info-grid">${parts.join('')}</div>` : '';
}

function rowCatsHtml(r, key) {
  const defs = [
    ['gd.food', 'food', r[1], 'food'],
    ['gd.culture', 'culture', r[2], 'culture'],
    ['gd.localLang', 'lang', r[3], null],
    ['gd.gift', 'gift', r[4], 'gift'],
  ];
  return defs.filter(([, , v]) => v && String(v).trim()).map(([lk, cls, v, kind]) => {
    const ic = kind ? cvi(key, kind) : '';
    return `
    <div class="rg-cat rg-cat--${cls}">
      <span class="rg-cat__label">${ic ? `<span class="rg-cat__ic">${ic}</span>` : '<i></i>'}${t(lk)}</span>
      <div class="rg-chips">${splitItems(v).map(x => `<span class="rg-chip">${esc(x)}</span>`).join('')}</div>
    </div>`;
  }).join('');
}

function regionGroupsHtml(g, key) {
  return g.groups.map(gr => {
    const isRows = Array.isArray(gr.rows) && gr.rows.length;
    const items = isRows ? gr.rows : (gr.facts || []);
    const open = items.length <= 6;
    const kind = isRows ? 'rows' : 'facts';
    const body = isRows
      ? `<div class="rg-rows">${gr.rows.map(r => `<article class="rg-row" data-rg-item data-rg-search="${esc(r.join(' ').toLowerCase())}">
          <header><span class="rg-row__ic">${iconSvg('pin')}</span><h5>${esc(r[0])}</h5></header>
          <div class="rg-cats">${rowCatsHtml(r, key)}</div>
        </article>`).join('')}</div>`
      : `<div class="rg-facts">${(gr.facts || []).map(([n, f]) => `<article class="rg-fact" data-rg-item data-rg-search="${esc((n + ' ' + f).toLowerCase())}">
          <span class="rg-fact__ic">${iconSvg('pin')}</span>
          <div><b>${esc(n)}</b><p>${esc(f)}</p></div>
        </article>`).join('')}</div>`;
    const note = gr.note ? `<p class="rg-note"><b>${t('gd.note')}</b> ${esc(gr.note)}</p>` : '';
    const sub = [gr.s, items.length + ' ' + t('rg.items')].filter(Boolean).join(' · ');
    return `<section class="rg-group ${open ? 'is-open' : ''}" data-rg-kind="${kind}">
      <button type="button" class="rg-group__head" data-rg-toggle aria-expanded="${open}">
        <span class="rg-group__ic">${iconSvg(isRows ? 'bookmark' : 'pin')}</span>
        <span class="rg-group__txt"><h4>${esc(gr.t)}</h4><small>${esc(sub)}</small></span>
        <span class="rg-group__chev">${iconSvg('right')}</span>
      </button>
      <div class="rg-group__body">${body}${note}</div>
    </section>`;
  }).join('');
}

function regionsHtml(g, key) {
  return `<div data-rg-box data-rg-country="${esc(key)}">
    <div class="rg-tools">
      <div class="rg-tabs" role="tablist">
        <button type="button" class="rg-tab is-active" data-rg-tab="all">${t('rg.all')}</button>
        <button type="button" class="rg-tab" data-rg-tab="jurnal">${t('rg.journal')}</button>
        <button type="button" class="rg-tab" data-rg-tab="kuliner">${t('rg.culture')}</button>
        <button type="button" class="rg-tab" data-rg-tab="wisata">${t('rg.wisata')}</button>
      </div>
      <div class="rg-tools__row">
        <label class="rg-search">${iconSvg('search')}<input type="search" data-rg-search placeholder="${esc(t('rg.searchPh'))}" autocomplete="off"></label>
        <button type="button" class="rg-toggleall" data-rg-toggleall>${t('rg.openAll')}</button>
      </div>
    </div>
    <div class="rg-jtrav" data-rg-jpane>
      <div data-jtrav-feed></div>
      <p class="jtrav-tagline">${fill(t('jr.tagFor'), { tag: esc(jtTagLabel(key)) })}</p>
      <button type="button" class="btn btn--teal jtrav-up" data-jtrav-upload data-jtrav-country="${esc(key)}">${t('jr.new')}</button>
    </div>
    <div class="rg-list">${regionGroupsHtml(g, key)}<p class="rg-empty" hidden>${t('rg.noResult')}</p></div>
    <div class="rg-wisata" data-rg-wpane hidden></div>
  </div>`;
}

function setGroupOpen(gr, open) {
  gr.classList.toggle('is-open', open);
  const btn = gr.querySelector('[data-rg-toggle]');
  if (btn) btn.setAttribute('aria-expanded', String(open));
}

function syncToggleAll(box) {
  const btn = box.querySelector('[data-rg-toggleall]');
  if (!btn) return;
  const groups = [...box.querySelectorAll('.rg-group:not([hidden])')];
  const allOpen = groups.length && groups.every(g => g.classList.contains('is-open'));
  btn.textContent = allOpen ? t('rg.closeAll') : t('rg.openAll');
}

function applyRegionFilter(box) {
  const tab = box.dataset.rgTab || 'all';
  const q = (box.dataset.rgQuery || '').trim().toLowerCase();
  const pane = box.querySelector('[data-rg-jpane]');
  if (pane) pane.hidden = tab === 'kuliner' || tab === 'wisata';
  const listEl = box.querySelector('.rg-list');
  if (listEl) listEl.hidden = tab === 'jurnal' || tab === 'wisata';
  const wpane = box.querySelector('[data-rg-wpane]');
  if (wpane) {
    wpane.hidden = tab !== 'wisata';
    if (tab === 'wisata') {
      const ckey = box.dataset.rgCountry || state.detail;
      const list = (window.WISATA && window.WISATA[ckey]) || [];
      wpane.innerHTML = list.length
        ? '<div class="wz-grid">' + list.map(w => wisataCardHtml(w, ckey)).join('') + '</div>'
        : '<p class="flight-empty" style="text-align:center;padding:18px 8px">' + esc(t('wz.none')) + '</p>';
    }
  }
  let any = false;
  box.querySelectorAll('.rg-group').forEach(gr => {
    // Semua: postingan + fakta wilayah. Budaya & Kuliner: hanya baris makanan/tradisi/oleh-oleh yang sudah ada.
    let show = tab === 'all' ? gr.dataset.rgKind === 'facts'
      : tab === 'kuliner' ? gr.dataset.rgKind === 'rows' : false;
    let visible = 0, total = 0;
    gr.querySelectorAll('[data-rg-item]').forEach(it => {
      total++;
      const ok = !q || (it.dataset.rgSearch || '').includes(q);
      it.hidden = !ok;
      if (ok) visible++;
    });
    if (q && total && !visible) show = false;
    gr.hidden = !show;
    if (show) {
      any = true;
      if (q) setGroupOpen(gr, true);
    }
  });
  renderTravelerFeed(box);
  const feed = box.querySelector('[data-jtrav-feed]');
  const hasPosts = tab !== 'kuliner' && !!feed && !!feed.querySelector('.post');
  const empty = box.querySelector('.rg-list .rg-empty');
  if (empty) empty.hidden = (tab === 'wisata') ? true : (any || hasPosts);
  syncToggleAll(box);
}

function bindRegionTools(box) {
  if (!box || box.dataset.rgBound) return;
  box.dataset.rgBound = '1';
  box.addEventListener('click', e => {
    const tabBtn = e.target.closest('[data-rg-tab]');
    if (tabBtn) {
      box.querySelectorAll('[data-rg-tab]').forEach(b => b.classList.toggle('is-active', b === tabBtn));
      box.dataset.rgTab = tabBtn.dataset.rgTab;
      applyRegionFilter(box);
      return;
    }
    const allBtn = e.target.closest('[data-rg-toggleall]');
    if (allBtn) {
      const groups = [...box.querySelectorAll('.rg-group:not([hidden])')];
      const open = !groups.every(g => g.classList.contains('is-open'));
      groups.forEach(g => setGroupOpen(g, open));
      syncToggleAll(box);
      return;
    }
    const head = e.target.closest('[data-rg-toggle]');
    if (head) {
      const gr = head.closest('.rg-group');
      if (gr) { setGroupOpen(gr, !gr.classList.contains('is-open')); syncToggleAll(box); }
    }
  });
  const input = box.querySelector('[data-rg-search]');
  if (input) input.addEventListener('input', () => {
    box.dataset.rgQuery = input.value;
    applyRegionFilter(box);
  });
  delete box.dataset.rgTab;
  delete box.dataset.rgQuery;
  renderTravelerFeed(box);
  syncToggleAll(box);
}

function guideKv(label, value) {
  if (!value) return '';
  return `<div class="gd-kv"><small>${label}</small><span>${value}</span></div>`;
}

function renderGuide() {
  const body = $('#guideBody');
  if (!body) return;
  renderGuideChips();

  if (state.guideTab === 'uang') {
    body.innerHTML = `
      <div class="gd-money">
        ${CURRENCY.map(([k, name, code, sym, note]) => `
          <article class="gd-card">
            <header class="gd-money__head">
              <span class="flag-lg">${guideFlag(k)}</span>
              <div><h4>${guideName(k)}</h4><span>${name}</span></div>
              <b class="gd-money__code">${code}</b>
            </header>
            <div class="gd-kv"><small>${t('gd.symbol')}</small><span>${sym}</span></div>
            <p class="gd-text">${note}</p>
          </article>`).join('')}
      </div>
      <section class="gd-group">
        <header><h4>${t('gd.crossFacts')}</h4></header>
        <ul class="gd-facts">${CURRENCY_FACTS.map(f => `<li>${f}</li>`).join('')}</ul>
      </section>
      <p class="gd-source">${t('gd.dataNote')}</p>`;
    return;
  }

  const g = GUIDE[state.guide] || GUIDE.indonesia;
  const country = COUNTRIES[state.guide];
  const extraHtml = adminEntriesHtml(state.guide);

  body.innerHTML = `
    <div class="gd-head">
      <span class="flag-xl">${guideFlag(state.guide)}</span>
      <span class="gd-head__icon">${cvi(state.guide, 'main')}</span>
      <div>
        <h3>${guideName(state.guide)}</h3>
        <p>${country ? country.native : 'República Democrática de Timor-Leste'}</p>
      </div>
    </div>

    ${factCardsHtml(g)}
    ${infoGridHtml(g)}

    <h3 class="gd-sec-title">${t('gd.regions')}</h3>
    ${regionsHtml(g, state.guide)}
    ${extraHtml}
    <p class="gd-source">${t('gd.dataNote')}</p>`;

  const box = body.querySelector('[data-rg-box]');
  if (box) bindRegionTools(box);
}

function renderDetailGuide(key) {
  const f = $('#detailFacts'), info = $('#detailInfo'), reg = $('#detailRegions');
  if (!f || !info || !reg) return;
  const g = GUIDE[key] || GUIDE.indonesia;
  if (!g) { f.innerHTML = ''; info.innerHTML = ''; reg.innerHTML = ''; return; }
  f.innerHTML = `<h3 class="detail-h detail-h--sec"><span>${t('detail.facts')}</span></h3>${factCardsHtml(g)}`;
  f.hidden = !g.fact && !g.cityFact;
  info.innerHTML = `<h3 class="detail-h detail-h--sec"><span>${t('gd.lang')} &amp; ${t('gd.currency')}</span></h3>${infoGridHtml(g)}`;
  reg.innerHTML = `<h3 class="detail-h detail-h--sec"><span>${t('gd.regions')}</span></h3>${regionsHtml(g, key)}`;
  const box = reg.querySelector('[data-rg-box]');
  if (box) bindRegionTools(box);
}

function handleAudioClick(e) {
  const b = e.target.closest('[data-gaudio],[data-gspeak]');
  if (!b) return;
  if (b.dataset.gaudio) return guidePlay(b.dataset.gaudio, b);
  if (b.classList.contains('is-on')) return guideStopAudio();
  guideSpeak(b.dataset.gspeak, b.dataset.glang, b);
}
$('#guideBody').addEventListener('click', handleAudioClick);
$('#detailCulture').addEventListener('click', handleAudioClick);

$$('#guideTabs button').forEach(b => b.addEventListener('click', () => {
  $$('#guideTabs button').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  state.guideTab = b.dataset.gtab;
  renderGuide();
  $('#view-panduan').scrollTop = 0;
}));

$('#guideChips').addEventListener('click', e => {
  const b = e.target.closest('[data-gcountry]');
  if (!b) return;
  state.guide = b.dataset.gcountry;
  renderGuide();
  $('#view-panduan').scrollTop = 0;
});

$('#openGuide').addEventListener('click', () => {
  state.guideTab = 'negara';
  $$('#guideTabs button').forEach(x => x.classList.toggle('is-active', x.dataset.gtab === 'negara'));
  renderGuide();
  openPush('panduan');
});

$('#openTranslator').addEventListener('click', () => openPush('penerjemah'));
$('#openWeather').addEventListener('click', () => openWeather(featureKey()));


/* ============================================================
   DESTINASI TERSIMPAN + CATATAN (tersimpan di perangkat ini)
   Kunci: navora:saved = { countryKey: { key, notes: [{id,text,ts}] } }
   ============================================================ */
const SAVED_KEY = 'navora:saved';
let savedDest = loadJSON(SAVED_KEY, {});
if (!savedDest || typeof savedDest !== 'object' || Array.isArray(savedDest)) savedDest = {};
Object.keys(savedDest).forEach(k => {
  if (!COUNTRIES[k]) delete savedDest[k];
  else if (!Array.isArray(savedDest[k].notes)) savedDest[k] = { key: k, notes: [] };
});
function persistSaved() { saveJSON(SAVED_KEY, savedDest); }
const isSaved = k => !!savedDest[k];
const savedKeys = () => Object.keys(savedDest).filter(k => COUNTRIES[k]);

function ensureSaved(k) {
  if (!savedDest[k]) savedDest[k] = { key: k, notes: [] };
  return savedDest[k];
}
function toggleSaved(k, silent) {
  if (!COUNTRIES[k]) return false;
  if (isSaved(k)) { delete savedDest[k]; if (!silent) toast(t('toast.unsaved')); }
  else { ensureSaved(k); if (!silent) toast(t('toast.saved')); }
  persistSaved();
  renderSavedPanel(); syncSaveButtons();
  return isSaved(k);
}

function destNoteItemHTML(k, n) {
  return `<div class="note-item" data-note-id="${esc(n.id)}">
    <p>${esc(n.text)}</p>
    <div class="note-item__row">
      <button class="mini-btn" data-note-edit="${esc(k)}" data-note-id="${esc(n.id)}">${esc(t('note.edit'))}</button>
      <button class="mini-btn mini-btn--del" data-note-del="${esc(k)}" data-note-id="${esc(n.id)}">${esc(t('note.delete'))}</button>
    </div>
  </div>`;
}

function renderSavedPanel() {
  const box = $('#savedPanel');
  if (box) {
    const wKeys = Object.keys(savedPlaces);
    if (wKeys.length && box.querySelector('[data-saved-places]') === null) {
      box.insertAdjacentHTML('beforeend', `<div class="saved-places" data-saved-places>${wKeys.map(wid => {
        const w = findWisata(wid);
        if (!w) return '';
        const pt = photoOf('wz:' + wid);
        return `<article class="saved-card saved-place-card">
          <div class="saved-place-thumb">${pt ? `<img src="${esc(pt)}" alt="${esc(w.name)}" loading="lazy">` : `<span class="saved-place-empty">${esc(t('wz.photoNone'))}</span>`}</div>
          <div class="saved-card__head">
            <span class="flag-sm">${COUNTRIES[w.country] ? COUNTRIES[w.country].flag : ''}</span>
            <div><b>${esc(w.name)}</b><small>${esc(w.city)} · ${esc(COUNTRIES[w.country] ? cname(COUNTRIES[w.country]) : '')}</small></div>
            <div class="saved-card__acts"><button class="mini-btn mini-btn--del" data-wz-remove="${esc(wid)}">${esc(t('wz.unsave'))}</button></div>
          </div>
          <p class="saved-place-desc">${esc(w.desc)}</p>
        </article>`;
      }).join('')}</div>`);
    }
  }
  if (!box) return;
  const keys = savedKeys();
  const cnt = $('#savedCount');
  if (cnt) cnt.textContent = fill(t('saved.count'), { n: keys.length });
  if (!keys.length) {
    box.innerHTML = `<div class="saved-empty">${esc(t('saved.empty'))}</div>`;
    return;
  }
  box.innerHTML = keys.map(k => {
    const c = COUNTRIES[k];
    const notes = savedDest[k].notes || [];
    return `<article class="saved-card">
      <div class="saved-card__head">
        <span class="flag-sm">${c.flag}</span>
        <div><b>${esc(cname(c))}</b><small>${esc(c.popCity)} · ${wxTemp(k)}°C · ${esc(hhmm(nowAt(tzOf(k))))} ${esc(zoneName(k, tzOf(k)))}</small></div>
        <div class="saved-card__acts">
          <button class="mini-btn" data-saved-open="${esc(k)}">${esc(t('saved.open'))}</button>
          <button class="mini-btn mini-btn--del" data-saved-remove="${esc(k)}">${esc(t('saved.remove'))}</button>
        </div>
      </div>
      <div class="saved-card__notes">${notes.map(n => destNoteItemHTML(k, n)).join('')}</div>
      <div class="saved-add">
        <textarea data-saved-input="${esc(k)}" rows="2" maxlength="600" placeholder="${esc(t('note.label'))}…"></textarea>
        <button class="btn btn--teal" style="height:42px" data-saved-add="${esc(k)}">${esc(t('note.save'))}</button>
      </div>
    </article>`;
  }).join('');
}

function syncSaveButtons() {
  const mk = $('#mapSaveBtn');
  if (mk) mk.classList.toggle('is-saved', isSaved(state.map));
  const dk = state.detail;
  const bk = $('#bookmarkBtn');
  if (bk && dk) bk.classList.toggle('is-saved', isSaved(dk));
  const ds = $('#detailSaveBtn');
  if (ds && dk) {
    ds.classList.toggle('is-saved', isSaved(dk));
    const lbl = $('#detailSaveLabel');
    if (lbl) lbl.textContent = isSaved(dk) ? t('save.saved') : t('save.dest');
  }
}

/* panel catatan di halaman detail */
let editingNoteId = null;
function renderDestNotes() {
  const k = state.detail;
  const list = $('#destNoteList');
  const title = $('#destNoteTitle');
  if (!list || !k) return;
  const c = COUNTRIES[k];
  if (title) title.textContent = t('note.open') + ' — ' + cname(c);
  const notes = (savedDest[k] && savedDest[k].notes) || [];
  list.innerHTML = notes.length
    ? notes.map(n => destNoteItemHTML(k, n)).join('')
    : `<p class="muted" style="font-size:12px">${esc(t('note.empty'))}</p>`;
  const saveBtn = $('#destNoteSave');
  if (saveBtn) saveBtn.querySelector('span').textContent = editingNoteId ? t('note.saveEdit') : t('note.save');
  const cancel = $('#destNoteCancel');
  if (cancel) cancel.hidden = !editingNoteId;
}

function startEditNote(k, id) {
  const entry = savedDest[k];
  const n = entry && entry.notes.find(x => x.id === id);
  if (!n) return;
  if (state.detail === k) {
    editingNoteId = id;
    $('#destNoteBox').hidden = false;
    $('#destNoteInput').value = n.text || '';
    renderDestNotes();
    $('#destNoteInput').focus();
  } else {
    const ta = $(`[data-saved-input="${k}"]`);
    if (ta) { ta.value = n.text || ''; ta.dataset.editing = id; ta.focus(); }
  }
}
function deleteNote(k, id) {
  const entry = savedDest[k];
  if (!entry) return;
  entry.notes = entry.notes.filter(x => x.id !== id);
  persistSaved();
  toast(t('note.deleted'));
  renderSavedPanel(); renderDestNotes();
}
function upsertNote(k, text, editId) {
  const entry = ensureSaved(k);
  const clean = String(text || '').trim();
  if (!clean) { toast(t('note.needText')); return false; }
  if (editId) {
    const n = entry.notes.find(x => x.id === editId);
    if (n) { n.text = clean; n.ts = Date.now(); toast(t('note.updated')); }
  } else {
    entry.notes.unshift({ id: 'n' + Date.now() + Math.random().toString(36).slice(2, 6), text: clean, ts: Date.now() });
    toast(t('note.added'));
  }
  persistSaved();
  renderSavedPanel(); renderDestNotes(); syncSaveButtons();
  return true;
}

/* widget jam lokal & cuaca di detail */
function updateLocalWidget() {
  const k = state.detail;
  if (!k || !COUNTRIES[k]) return;
  const c = COUNTRIES[k];
  const w = wxOf(k);
  const tm = $('#lwTime'); if (tm) tm.textContent = hhmmss(nowAt(tzOf(k)));
  const zn = $('#lwZone'); if (zn) zn.textContent = zoneName(k, tzOf(k)) + (TZ_ZONES[k] ? ' · ' + TZ_ZONES[k][1] : '');
  const city = $('#lwCity'); if (city) city.textContent = c.popCity + ', ' + cname(c);
  const wx = $('#lwWx'); if (wx) wx.textContent = wxTemp(k) + '°C';
  const wd = $('#lwWxDesc'); if (wd) wd.textContent = wxDesc(k);
  const use = $('#lwWxIcon use'); if (use) use.setAttribute('href', '#ic-' + wxIcon(k));
  const meta = $('#lwMeta');
  if (meta) meta.innerHTML = w
    ? `${pick('Terasa', 'Feels')} ${Number.isFinite(w.feels) ? Math.round(w.feels) : wxTemp(k) + 3}°C<br>${pick('Kelembapan', 'Humidity')} ${Number.isFinite(w.hum) ? Math.round(w.hum) : '—'}% · ${pick('Angin', 'Wind')} ${Number.isFinite(w.wind) ? Math.round(w.wind) : '—'} ${pick('km/j', 'km/h')}`
    : (liveFail ? t('lw.offline') : t('lw.loading'));
  const note = $('#lwNote');
  if (note) {
    if (k === 'indonesia') { note.hidden = false; note.textContent = t('lw.indonesiaNote'); }
    else if (!w && liveFail) { note.hidden = false; note.textContent = t('lw.offline'); }
    else note.hidden = true;
  }
}

/* ============================================================
   DETAIL
   ============================================================ */
function fillDetail(key) {
  const c = COUNTRIES[key] || COUNTRIES.thailand;
  $('#detailImg').src = c.img;
  $('#detailImg').alt = cname(c);
  $('#detailName').textContent = cname(c);
  $('#detailNative').textContent = c.native;
  $('#detailFlag').textContent = c.flag;
  const dib = $('#detailIconBadge');
  if (dib) { dib.innerHTML = cvi(key, 'main'); dib.hidden = !cvi(key, 'main'); }
  $('#statCity').textContent = c.city;
  $('#statPop').textContent = formatPop(c);
  $('#statArea').textContent = formatArea(c);
  $('#aboutName').textContent = cname(c);
  $('#aboutText').textContent = pick(c.about, c.aboutEn);
  const w = wxOf(key);
  $('#detailWeatherDesc').textContent = wxDesc(key);
  $('#detailTime').textContent = hhmm(nowAt(tzOf(key)));
  $('#detailTemp').textContent = wxTemp(key) + '°C';
  $('#detailHum').textContent = (w && Number.isFinite(w.hum) ? Math.round(w.hum) : 62 + (c.temp % 12)) + '%';
  const dwSun = document.querySelector('.weather-card__temp .sun use');
  if (dwSun) dwSun.setAttribute('href', '#ic-' + wxIcon(key));
  const dw = $('#detailWeatherImg');
  if (dw) { dw.src = c.img; dw.alt = cname(c); }
  renderDetailGuide(key);
  renderDetailCulture(key);
  renderDetailWisata(key);
  updateLocalWidget();
  renderDestNotes();
  syncSaveButtons();
}

function openDetail(key) {
  state.detail = key;
  editingNoteId = null;
  const dnInput = $('#destNoteInput'); if (dnInput) dnInput.value = '';
  const dnBox = $('#destNoteBox'); if (dnBox) dnBox.hidden = true;
  fillDetail(key);
  syncSaveButtons();
  $$('#detailTabs button').forEach((b, i) => b.classList.toggle('is-active', i === 0));
  openPush('detail');
}

function refreshCountry() {
  const c = COUNTRIES[state.map];
  if (c) {
    $('#mapCardName').textContent = cname(c);
    $('#mapCardTag').textContent = ctag(c);
    $('#mapCard img').alt = cname(c);
  }
  if (state.detail) fillDetail(state.detail);
  clockTick();
}

$$('#detailTabs button').forEach(b => b.addEventListener('click', () => {
  $$('#detailTabs button').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  const v = $('#view-detail');
  const dc = $('#detailCulture');
  const df = $('#detailFacts');
  const dr = $('#detailRegions');
  const dwa = $('#detailWisata');
  const target = b.dataset.dtab === 'wisata' ? (dwa && dwa.innerHTML ? dwa : $('#aboutText'))
    : b.dataset.dtab === 'facts' ? (df && !df.hidden ? df : $('#detailStats'))
    : b.dataset.dtab === 'culture' ? (dc && !dc.hidden ? dc : (dr && dr.innerHTML ? dr : $('#aboutText')))
    : b.dataset.dtab === 'regions' ? (dr && dr.innerHTML ? dr : $('#aboutText')) : null;
  if (target) {
    const y = target.getBoundingClientRect().top - v.getBoundingClientRect().top + v.scrollTop - 16;
    v.scrollTo({ top: y, behavior: 'smooth' });
  } else {
    v.scrollTo({ top: 0, behavior: 'smooth' });
  }
}));

$('#bookmarkBtn').addEventListener('click', e => {
  e.stopPropagation();
  toggleSaved(state.detail || state.map);
});

$('#moreAbout').addEventListener('click', () => {
  const k = state.detail || 'indonesia';
  state.guide = GUIDE[k] ? k : 'indonesia';
  state.guideTab = 'negara';
  $$('#guideTabs button').forEach(x => x.classList.toggle('is-active', x.dataset.gtab === 'negara'));
  renderGuide();
  openPush('panduan');
});
$('#weatherCard').addEventListener('click', () => openWeather(state.detail || featureKey()));
$('#planTrip').addEventListener('click', () => { showTab('checkpoint'); toast(t('toast.planOpen')); });

const detailSaveBtn = $('#detailSaveBtn');
if (detailSaveBtn) detailSaveBtn.addEventListener('click', () => toggleSaved(state.detail || state.map));
const detailNoteBtn = $('#detailNoteBtn');
if (detailNoteBtn) detailNoteBtn.addEventListener('click', () => {
  const box = $('#destNoteBox');
  if (!box) return;
  box.hidden = !box.hidden;
  if (!box.hidden) { renderDestNotes(); $('#destNoteInput') && $('#destNoteInput').focus(); }
});
const destNoteSave = $('#destNoteSave');
if (destNoteSave) destNoteSave.addEventListener('click', () => {
  const input = $('#destNoteInput');
  if (upsertNote(state.detail || state.map, input.value, editingNoteId)) {
    input.value = ''; editingNoteId = null; renderDestNotes();
  }
});
const destNoteCancel = $('#destNoteCancel');
if (destNoteCancel) destNoteCancel.addEventListener('click', () => {
  editingNoteId = null; $('#destNoteInput').value = ''; renderDestNotes();
});

/* aksi di panel tersimpan & tombol catatan (delegasi, dipakai di 2 tempat) */
let _photoTargetId = null;
document.addEventListener('change', e => {
  const inp = e.target.closest('[data-photo-input]');
  if (!inp) return;
  const id = inp.dataset.photoInput;
  const f = inp.files && inp.files[0];
  inp.value = '';
  if (!f || !id) return;
  if (!isLocalAdmin()) { toast(t('flights.adminOnly')); return; }
  const rd = new FileReader();
  rd.onload = () => { savePhoto(id, String(rd.result || '')); };
  rd.readAsDataURL(f);
});
document.addEventListener('click', e => {
  if (!e.target.closest('[data-photo-btn],[data-photo-remove],[data-wz-save],[data-wz-remove],[data-wz-open]')) return;
  const photoBtn = e.target.closest('[data-photo-btn]');
  if (photoBtn) {
    if (!isLocalAdmin()) { toast(t('flights.adminOnly')); return; }
    const id = photoBtn.dataset.photoBtn;
    const wrap = photoBtn.closest('.photo-frame');
    const inp = wrap && wrap.querySelector('[data-photo-input="' + id + '"]');
    if (inp) inp.click();
    return;
  }
  const photoRemove = e.target.closest('[data-photo-remove]');
  if (photoRemove) {
    if (!isLocalAdmin()) { toast(t('flights.adminOnly')); return; }
    removePhoto(photoRemove.dataset.photoRemove);
    return;
  }
  const wzSave = e.target.closest('[data-wz-save]');
  if (wzSave) { toggleSavedPlace(wzSave.dataset.wzSave); return; }
  const wzOpen = e.target.closest('[data-wz-open]');
  if (wzOpen) { const w = findWisata(wzOpen.dataset.wzOpen); if (w) { openDetail(w.country); scrollToWisata(w.id); } }
  // data-wz-remove ditangani renderSavedPanel di bawah
});

document.addEventListener('click', e => {
  const open = e.target.closest('[data-saved-open]');
  if (open) { openDetail(open.dataset.savedOpen); return; }
  const rem = e.target.closest('[data-saved-remove]');
  if (rem) { toggleSaved(rem.dataset.savedRemove); return; }
  const add = e.target.closest('[data-saved-add]');
  if (add) {
    const k = add.dataset.savedAdd;
    const ta = document.querySelector(`[data-saved-input="${k}"]`);
    if (ta && upsertNote(k, ta.value, ta.dataset.editing || null)) { ta.value = ''; delete ta.dataset.editing; }
    return;
  }
  const ed = e.target.closest('[data-note-edit]');
  if (ed) { startEditNote(ed.dataset.noteEdit, ed.dataset.noteId); return; }
  const del = e.target.closest('[data-note-del]');
  if (del) { deleteNote(del.dataset.noteDel, del.dataset.noteId); }
});

/* ============================================================
   CUACA
   ============================================================ */
function renderHourly() {
  const box = $('#hourly');
  if (!box) return;
  const w = wxOf(weatherKey());
  const dayLabel = d => d.toLocaleDateString(state.lang === 'en' ? 'en-GB' : 'id-ID', { weekday: 'short' });

  if (state.weatherTab === 'jam') {
    if (w && w.hourly.length) {
      box.innerHTML = w.hourly.slice(0, 8).map((h, i) => {
        const hour = i === 0 ? t('clock.now') : h.time.slice(11, 13) + '.00';
        return `<div class="hour">
          <small>${hour}</small>
          <svg><use href="#ic-${wxInfo(h.code).icon}"/></svg>
          <b>${Math.round(h.temp)}°</b>
          <span>${t(wxInfo(h.code).k)}</span>
        </div>`;
      }).join('');
    } else {
      const base = nowAt(tzOf(weatherKey()));
      const t0 = COUNTRIES[weatherKey()].temp;
      const temps = [t0, t0 + 1, t0 + 1, t0, t0 - 1, t0 - 2, t0 - 2];
      box.innerHTML = temps.map((temp, i) => {
        const h = new Date(base.getTime() + i * 3600000);
        return `<div class="hour">
          <small>${i === 0 ? t('clock.now') : pad(h.getHours()) + '.00'}</small>
          <svg><use href="#ic-sun"/></svg>
          <b>${temp}°</b>
          <span>${t('w.feels')} ${temp + 2}°</span>
        </div>`;
      }).join('');
    }
  } else if (state.weatherTab === 'hari' && w && w.daily.length) {
    box.innerHTML = w.daily.slice(0, 7).map((d, i) => {
      const label = i === 0 ? t('clock.now') : dayLabel(new Date(d.time + 'T00:00'));
      return `<div class="hour">
        <small>${label}</small>
        <svg><use href="#ic-${wxInfo(d.code).icon}"/></svg>
        <b>${Math.round(d.max)}°</b>
        <span>${t(wxInfo(d.code).k)}</span>
      </div>`;
    }).join('');
  } else if (w && w.daily.length) {
    box.innerHTML = w.daily.slice(0, 7).map((d, i) => {
      const label = i === 0 ? t('clock.now') : dayLabel(new Date(d.time + 'T00:00'));
      return `<div class="hour">
        <small>${label}</small>
        <svg><use href="#ic-${wxInfo(d.code).icon}"/></svg>
        <b>${Math.round(d.max)}°</b>
        <span>${Math.round(d.min)}° · ${t(wxInfo(d.code).k)}</span>
      </div>`;
    }).join('');
  } else if (state.weatherTab === 'hari') {
    box.innerHTML = DAILY.map((d, i) => {
      const date = new Date(Date.now() + i * 86400000);
      const label = i === 0 ? t('clock.now') : dayLabel(date);
      return `<div class="hour">
        <small>${label}</small>
        <svg><use href="#ic-sun"/></svg>
        <b>${d.temp}</b>
        <span>${t(d.k)}</span>
      </div>`;
    }).join('');
  } else {
    box.innerHTML = WEEKLY.map((d, i) => `
      <div class="hour">
        <small>${pick('M', 'W')}${i + 1}</small>
        <svg><use href="#ic-sun"/></svg>
        <b>${d.temp}</b>
        <span>${t(d.k)}</span>
      </div>`).join('');
  }
}

$$('#weatherTabs button').forEach(b => b.addEventListener('click', () => {
  $$('#weatherTabs button').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  state.weatherTab = b.dataset.wtab;
  renderHourly();
}));

/* ============================================================
   JURNAL
   ============================================================ */
function abbreviate(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.0', '') + 'K';
  return String(n);
}

/* ---------- sambungan penyimpanan online ---------- */
const CFG = window.NAVORA_CONFIG || {};
const CLOUD = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
let sb = null;
if (CLOUD && window.supabase) sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);

let clientToken = '';
try { clientToken = localStorage.getItem('navora:client') || ''; } catch {}
if (!clientToken) {
  clientToken = 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  try { localStorage.setItem('navora:client', clientToken); } catch {}
}

let jPosts = [];
let jLikes = [];
let jComments = [];
let jBusy = false;
let cmtPostId = null;
let cmtReplyTo = null;
let jRepliesOk = null;
let cmtOpen = new Set();
let cmtEditId = null;
let cmtEditDraft = '';

function jAgo(iso) {
  const d = new Date(iso);
  const m = Math.round((Date.now() - d.getTime()) / 60000);
  if (m < 1) return pick('baru saja', 'just now');
  if (m < 60) return m + pick(' menit lalu', ' min ago');
  const h = Math.round(m / 60);
  if (h < 24) return h + pick(' jam lalu', ' h ago');
  const dd = Math.round(h / 24);
  if (dd < 7) return dd + pick(' hari lalu', ' d ago');
  return d.toLocaleDateString(pick('id-ID', 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' });
}

const jLikeCount = id => jLikes.filter(l => l.post_id === id).length;

function renderJournal() {
  if (!CLOUD) return renderDemoJournal();
  const box = $('#journalFeed');
  if (!box) return;
  if (!jPosts.length) {
    box.innerHTML = `<p class="empty-feed">${jBusy ? t('jr.loading') : t('jr.empty')}</p>`;
    renderTravelerFeeds();
    return;
  }
  box.innerHTML = jPosts.map(p => {
    const liked = jLikes.some(l => l.post_id === p.id && l.client_token === clientToken);
    const mine = canDelete(p);
    const media = p.kind === 'video'
      ? `<video src="${esc(p.media_url)}" controls playsinline preload="metadata"></video>`
      : `<img src="${esc(p.media_url)}" alt="${esc(p.caption || 'Foto jurnal')}" loading="lazy">`;
    return `
    <article class="post" data-post-id="${p.id}">
      <div class="post__head">
        <span class="post__avatar">${esc((p.name || 'T').trim().charAt(0).toUpperCase())}</span>
        <div><b>${esc(p.name || t('jr.guest'))}</b><span>${jAgo(p.created_at)}</span></div>
        ${mine ? `<button class="mini mini--danger post__del" data-jdel="${p.id}" aria-label="${t('jr.delete')}" title="${t('jr.delete')}"><svg><use href="#ic-trash"/></svg></button>` : ''}
      </div>
      <div class="post__media">${media}</div>
      <div class="post__actions">
        <button class="act ${liked ? 'is-liked' : ''}" data-jlike="${p.id}" aria-label="Suka">
          <svg><use href="#ic-heart"/></svg><span>${abbreviate(jLikeCount(p.id))}</span>
        </button>
        <button class="act" data-jcmt="${p.id}" aria-label="${t('jr.comments')}">
          <svg><use href="#ic-chat"/></svg><span>${jCmtCount(p.id)}</span>
        </button>
        <button class="act" data-jshare="${p.id}" aria-label="${t('jr.share')}"><svg><use href="#ic-share"/></svg></button>
      </div>
      ${p.caption ? `<p class="post__cap"><b>${esc(p.name || t('jr.guest'))}</b>${esc(p.caption)}</p>` : ''}
    </article>`;
  }).join('');
  renderTravelerFeeds();
}

async function loadJournal() {
  if (!sb) return;
  jBusy = true;
  renderJournal();
  const { data: posts, error } = await sb.from('posts').select('*').order('created_at', { ascending: false }).limit(60);
  if (!error) jPosts = posts || [];
  const ids = jPosts.map(p => p.id);
  jLikes = []; jComments = [];
  if (ids.length) {
    const [l, c] = await Promise.all([
      sb.from('likes').select('post_id, client_token').in('post_id', ids),
      sb.from('comments').select('*').in('post_id', ids).order('created_at'),
    ]);
    jLikes = l.data || [];
    jComments = c.data || [];
  }
  jBusy = false;
  renderJournal();
}

/* ---------- Jurnal Traveler di bagian Jurnal & Budaya ----------
   Isinya postingan yang sama dengan feed Jurnal utama (tersimpan permanen
   di penyimpanan online). Hapus hanya oleh pemilik postingan atau admin. */
let jIsAdmin = false;
let adminCheckPromise = null;
function canDelete(p) { return !!p && (p.owner_token === clientToken || jIsAdmin); }

function ensureAdminFlag() {
  if (adminCheckPromise || !sb) return adminCheckPromise;
  adminCheckPromise = (async () => {
    try {
      const { data } = await sb.auth.getUser();
      const user = data && data.user;
      if (!user) { jIsAdmin = false; return; }
      const { data: prof } = await sb.from('profiles').select('is_admin').eq('id', user.id).maybeSingle();
      jIsAdmin = !!(prof && prof.is_admin);
    } catch { jIsAdmin = false; }
    renderJournal();
    renderTravelerFeeds();
  })();
  return adminCheckPromise;
}

function travelerCardHtml(p) {
  const liked = jLikes.some(l => l.post_id === p.id && l.client_token === clientToken);
  const media = p.kind === 'video'
    ? `<video src="${esc(p.media_url)}" controls playsinline preload="metadata"></video>`
    : `<img src="${esc(p.media_url)}" alt="${esc(p.caption || 'Foto jurnal')}" loading="lazy">`;
  return `
  <article class="post">
    <div class="post__head">
      <span class="post__avatar">${esc((p.name || 'T').trim().charAt(0).toUpperCase())}</span>
      <div><b>${esc(p.name || t('jr.guest'))}</b><span>${jAgo(p.created_at)}</span></div>
      ${canDelete(p) ? `<button class="mini mini--danger post__del" data-jdel="${p.id}" aria-label="${t('jr.delete')}" title="${t('jr.delete')}"><svg><use href="#ic-trash"/></svg></button>` : ''}
    </div>
    <div class="post__media">${media}</div>
    <div class="post__actions">
      <button class="act ${liked ? 'is-liked' : ''}" data-jlike="${p.id}" aria-label="Suka">
        <svg><use href="#ic-heart"/></svg><span>${abbreviate(jLikeCount(p.id))}</span>
      </button>
      <button class="act" data-jcmt="${p.id}" aria-label="${t('jr.comments')}">
        <svg><use href="#ic-chat"/></svg><span>${jCmtCount(p.id)}</span>
      </button>
      <button class="act" data-jshare="${p.id}" aria-label="${t('jr.share')}"><svg><use href="#ic-share"/></svg></button>
    </div>
    ${p.caption ? `<p class="post__cap"><b>${esc(p.name || t('jr.guest'))}</b>${esc(p.caption)}</p>` : ''}
  </article>`;
}


/* ---------- Jurnal Traveler per negara: hanya postingan dengan tagar negara ---------- */
const JT_ALIASES = {
  indonesia: ['indonesia'],
  malaysia: ['malaysia'],
  singapura: ['singapura', 'singapore', 'singapure'],
  filipina: ['filipina', 'philippines', 'philippine', 'pilipinas'],
  thailand: ['thailand'],
  vietnam: ['vietnam'],
  kamboja: ['kamboja', 'cambodia'],
  laos: ['laos'],
  myanmar: ['myanmar', 'burma'],
  brunei: ['brunei'],
  timorleste: ['timorleste', 'timoreste', 'timor-leste'],
};
const jtNormTag = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/-/g, '');
function jtTagsOf(text) {
  const out = new Set();
  String(text || '').replace(/#([\p{L}\p{N}_-]+)/gu, (m, g) => { out.add(jtNormTag(g)); return m; });
  return out;
}
function jtCountryTags(key) {
  const c = COUNTRIES[key];
  const names = [key, c && c.name, c && c.nameEn].filter(Boolean);
  const set = new Set((JT_ALIASES[key] || []).map(jtNormTag));
  names.forEach(n => set.add(jtNormTag(n)));
  return set;
}
function jtHasCountryTag(text, key) {
  const wanted = jtCountryTags(key);
  if (!wanted.size) return false;
  const tags = jtTagsOf(text);
  for (const w of wanted) if (tags.has(w)) return true;
  return false;
}
function jtTagLabel(key) {
  const c = COUNTRIES[key];
  return c ? (c.name || key) : key;
}
let jtPendingCountry = '';

function renderTravelerFeed(box) {
  const feed = box && box.querySelector('[data-jtrav-feed]');
  if (!feed) return;
  const key = box.dataset.rgCountry || '';
  const q = (box.dataset.rgQuery || '').trim().toLowerCase();
  // Hanya postingan dengan tagar nama negara ini. Tanpa tagar negara = tidak tampil di sini.
  let list = key ? jPosts.filter(p => jtHasCountryTag(p.caption, key)) : [];
  if (q) list = list.filter(p => ((p.name || '') + ' ' + (p.caption || '')).toLowerCase().includes(q));
  feed.innerHTML = list.length ? list.map(travelerCardHtml).join('')
    : `<p class="rg-empty">${fill(t('jr.emptyCountry'), { tag: esc(jtTagLabel(key)) })}</p>`;
}
function renderTravelerFeeds() { $$('[data-rg-box]').forEach(renderTravelerFeed); }

function accountDisplayName() {
  const u = currentUser();
  if (u && String(u.name || '').trim()) return String(u.name).trim();
  if (u && String(u.email || '').trim()) return String(u.email).trim().split('@')[0];
  return t('jr.guest');
}

function openPostPanel(countryKey) {
  if (!CLOUD) return toast(t('jr.offline'));
  const key = countryKey && COUNTRIES[countryKey] ? countryKey : '';
  jtPendingCountry = key;
  $('#postCaption').value = key ? ('#' + jtTagLabel(key) + ' ') : '';
  $('#postFile').value = '';
  openPanel('post');
}

async function shareJournalPost(id) {
  const url = location.origin + location.pathname + '#post-' + id;
  try {
    if (navigator.share) { await navigator.share({ title: 'NAVORA Journal', url }); return; }
    await navigator.clipboard.writeText(url);
    toast(t('jr.linkCopied'));
  } catch { return; }
}

async function deleteJournalPost(id) {
  const p = jPosts.find(x => x.id === id);
  if (!p || !canDelete(p)) return toast(t('jr.delFail'));
  if (!confirm(t('jr.confirmDel'))) return;
  if (!sb) return toast(t('jr.offline'));
  let error = null;
  if (p.owner_token === clientToken) {
    const r = await sb.rpc('delete_post', { p_id: id, p_token: clientToken });
    error = r.error || (!r.data ? { message: 'tidak terhapus' } : null);
  } else {
    const r = await sb.from('posts').delete().eq('id', id);
    error = r.error;
  }
  if (error) return toast(t('jr.delFail'));
  jPosts = jPosts.filter(x => x.id !== id);
  renderJournal();
  toast(t('jr.deleted'));
}

document.addEventListener('click', async e => {
  const up = e.target.closest('[data-jtrav-upload]');
  if (up) return openPostPanel(up.dataset.jtravCountry || '');
  const feed = e.target.closest('[data-jtrav-feed]');
  if (!feed) return;
  const like = e.target.closest('[data-jlike]');
  if (like) return toggleLike(like.dataset.jlike);
  const cmt = e.target.closest('[data-jcmt]');
  if (cmt) return openComments(cmt.dataset.jcmt);
  const share = e.target.closest('[data-jshare]');
  if (share) return shareJournalPost(share.dataset.jshare);
  const del = e.target.closest('[data-jdel]');
  if (del) return deleteJournalPost(del.dataset.jdel);
});

async function toggleLike(id) {
  if (!sb) return toast(t('jr.offline'));
  const { data, error } = await sb.rpc('toggle_like', { p_post_id: id, p_token: clientToken });
  if (error) return toast(t('jr.failed'));
  if (data) jLikes.push({ post_id: id, client_token: clientToken });
  else jLikes = jLikes.filter(l => !(l.post_id === id && l.client_token === clientToken));
  renderJournal();
}

function renderReplyTarget() {
  const wrap = $('#cmtReplyTo'), nm = $('#cmtReplyName'), cancel = $('#cmtReplyCancel');
  if (!wrap || !nm) return;
  wrap.hidden = !cmtReplyTo;
  nm.textContent = cmtReplyTo ? cmtReplyTo.name : '';
  if (cancel) cancel.setAttribute('aria-label', t('jr.replyCancel'));
}

/* Tabel comments di Supabase hanya mengizinkan pilih dan tulis baris baru.
   Jadi balasan, edit, hapus, dan suka disimpan sebagai baris baru di tabel
   yang sama dengan penanda di awal body:
   [[re:<id>]] balasan, [[edit:<id>]] ubah teks, [[del:<id>]] hapus,
   [[like:<id>:<token>]] / [[unlike:<id>:<token>]] suka. */
const CMT_REPLY_RE = /^\[\[re:([0-9a-f-]{36})\]\]\s*/i;
const CMT_EDIT_RE = /^\[\[edit:([0-9a-f-]{36})\]\]\s*/i;
const CMT_DEL_RE = /^\[\[del:([0-9a-f-]{36})\]\]\s*/i;
const CMT_LIKE_RE = /^\[\[(like|unlike):([0-9a-f-]{36}):([a-z0-9_-]+)\]\]\s*/i;

function cmtParse(row) {
  const body = String(row.body || '');
  let m;
  if ((m = body.match(CMT_LIKE_RE))) return { kind: m[1].toLowerCase(), target: m[2].toLowerCase(), token: m[3] };
  if ((m = body.match(CMT_DEL_RE))) return { kind: 'del', target: m[1].toLowerCase() };
  if ((m = body.match(CMT_EDIT_RE))) return { kind: 'edit', target: m[1].toLowerCase(), text: body.slice(m[0].length) };
  if (row.parent_id) return { kind: 'reply', target: String(row.parent_id).toLowerCase(), text: body };
  if ((m = body.match(CMT_REPLY_RE))) return { kind: 'reply', target: m[1].toLowerCase(), text: body.slice(m[0].length) };
  return { kind: 'comment', text: body };
}

function cmtModel(postId) {
  const rows = jComments.filter(c => c.post_id === postId);
  const base = new Map(), edits = {}, deleted = new Set(), likes = {};
  rows.forEach(row => {
    const p = cmtParse(row);
    if (p.kind === 'comment' || p.kind === 'reply') {
      base.set(row.id, { ...row, _parent: p.kind === 'reply' ? p.target : null, _text: p.text, _edited: false });
    } else if (p.kind === 'edit') {
      edits[p.target] = p.text;
    } else if (p.kind === 'del') {
      deleted.add(p.target);
    } else if (p.kind === 'like' || p.kind === 'unlike') {
      const m = likes[p.target] || (likes[p.target] = {});
      m[p.token] = p.kind === 'like';
    }
  });
  base.forEach((c, id) => {
    if (edits[id] !== undefined) { c._text = edits[id]; c._edited = true; }
  });
  const parentOf = c => (c._parent && base.has(c._parent) ? c._parent : null);
  const rootOf = c => {
    let cur = c, g = 0;
    while (g++ < 30) { const pid = parentOf(cur); if (!pid) return cur.id; cur = base.get(pid); }
    return cur.id;
  };
  const all = [...base.values()];
  const isHidden = c => {
    if (deleted.has(c.id)) return true;
    let cur = c, g = 0;
    while (g++ < 30) {
      const pid = parentOf(cur);
      if (!pid) return false;
      if (deleted.has(pid)) return true;
      cur = base.get(pid);
    }
    return false;
  };
  const visible = all.filter(c => !isHidden(c));
  const likeInfo = c => {
    const m = (c && likes[c.id]) || {};
    return { count: Object.values(m).filter(Boolean).length, mine: !!m[clientToken] };
  };
  const roots = visible.filter(c => rootOf(c) === c.id);
  const kidsOf = root => visible.filter(c => c.id !== root.id && rootOf(c) === root.id);
  return { base, visible, roots, kidsOf, likeInfo };
}

function cmtThread(postId) {
  const m = cmtModel(postId);
  const threads = m.roots.map(r => {
    const kids = m.kidsOf(r);
    return { root: r, kids, score: kids.length + m.likeInfo(r).count, at: new Date(r.created_at || 0).getTime() };
  });
  // Komentar dengan balasan dan suka terbanyak tampil paling atas.
  threads.sort((a, b) => b.score - a.score || b.at - a.at);
  return { ...m, threads };
}

function jCmtCount(id) {
  return cmtModel(id).visible.length;
}

function cmtOwns(c) {
  return String((c && c.name) || '').trim() === accountDisplayName();
}

function renderComments() {
  const box = $('#cmtList');
  if (!box) return;
  if (!cmtPostId) { box.innerHTML = ''; renderReplyTarget(); return; }
  const model = cmtThread(cmtPostId);
  const row = (c, isReply) => {
    const li = model.likeInfo(c);
    const own = cmtOwns(c);
    const editing = cmtEditId === c.id;
    const bodyHtml = editing
      ? `<div class="cmt__edit"><input class="cmt__edit-input" id="cmtEditInput" type="text" maxlength="200" value="${esc(cmtEditDraft)}" autocomplete="off"><div class="cmt__edit-acts"><button class="cmt__act" type="button" data-ccancel>${t('jr.cancel')}</button><button class="cmt__act cmt__act--save" type="button" data-csave="${esc(c.id)}">${t('jr.save')}</button></div></div>`
      : `<p>${esc(c._text)}${c._edited ? ` <small class="cmt__edited">(${t('jr.edited')})</small>` : ''}</p>`;
    return `
    <div class="cmt${isReply ? ' cmt--reply' : ''}" data-cid="${esc(c.id)}">
      <b>${esc(c.name || t('jr.guest'))}</b>
      ${bodyHtml}
      <div class="cmt__foot">
        <small>${jAgo(c.created_at)}</small>
        <span class="cmt__acts">
          <button class="cmt__act ${li.mine ? 'is-liked' : ''}" type="button" data-clike="${esc(c.id)}" aria-label="${t(li.mine ? 'jr.unlike' : 'jr.like')}"><svg><use href="#ic-heart"/></svg>${li.count ? li.count : ''}</button>
          <button class="cmt__act" type="button" data-creply="${esc(c.id)}" data-cname="${esc(c.name || t('jr.guest'))}">${t('jr.reply')}</button>
          ${own ? `<button class="cmt__act" type="button" data-cedit="${esc(c.id)}">${t('jr.edit')}</button><button class="cmt__act cmt__act--del" type="button" data-cdel="${esc(c.id)}" aria-label="${t('jr.confirmDelCmt')}">${t('cp.delete')}</button>` : ''}
        </span>
      </div>
    </div>`;
  };
  box.innerHTML = model.threads.length ? model.threads.map(({ root, kids }) => {
    const open = cmtOpen.has(root.id);
    const toggle = kids.length
      ? `<button class="cmt__toggle" type="button" data-ctoggle="${esc(root.id)}">${open ? t('jr.hideReplies') : fill(t('jr.replies'), { n: kids.length })}</button>`
      : '';
    return `<div class="cmt-thread">${row(root, false)}${toggle}${open ? `<div class="cmt-kids">${kids.map(k => row(k, true)).join('')}</div>` : ''}</div>`;
  }).join('') : `<p class="empty-feed">${t('jr.noComments')}</p>`;
  renderReplyTarget();
  if (cmtEditId) {
    const inp = $('#cmtEditInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  }
}

async function openComments(id) {
  cmtPostId = id;
  cmtReplyTo = null;
  cmtEditId = null;
  cmtEditDraft = '';
  cmtOpen = new Set();
  renderComments();
  openPanel('cmt');
  if (jRepliesOk === null && sb) {
    const { error } = await sb.from('comments').select('parent_id').limit(1);
    jRepliesOk = !error;
    if (cmtPostId === id) renderComments();
  }
}

/* ---------- jurnal contoh (sebelum penyimpanan online tersambung) ---------- */
function renderDemoJournal() {
  let list = POSTS.map((p, i) => ({ p, i }));
  if (state.journalTab === 'ikuti') list = list.filter(x => x.p.follows);
  if (state.journalTab === 'baru') list.sort((a, b) => a.p.order - b.p.order);

  $('#journalFeed').innerHTML = list.length ? list.map(({ p, i }) => `
    <article class="post">
      <div class="post__head">
        <img src="img/hero.jpg" alt="Foto ${p.user}">
        <div><b>${p.user}</b><span>${p.place}</span></div>
        <button class="icon-btn icon-btn--plain" aria-label="Opsi">
          <svg><use href="#ic-more"/></svg>
        </button>
      </div>
      <div class="post__media">
        <img src="${p.img}" alt="${p.cap}">
        <span class="post__count">${p.shot}</span>
      </div>
      <div class="post__actions">
        <button class="act ${postState[i].liked ? 'is-liked' : ''}" data-like data-post="${i}" aria-label="Suka">
          <svg><use href="#ic-heart"/></svg><span>${abbreviate(postState[i].likes)}</span>
        </button>
        <button class="act" aria-label="Komentar"><svg><use href="#ic-chat"/></svg><span>${p.comments}</span></button>
        <button class="act" data-share aria-label="Bagikan"><svg><use href="#ic-share"/></svg></button>
        <button class="act ${postState[i].saved ? 'is-liked' : ''}" data-save data-post="${i}" aria-label="Simpan"><svg><use href="#ic-bookmark"/></svg></button>
      </div>
      <p class="post__cap"><b>${p.user}</b>${p.cap}<span class="post__tags">${p.tags}</span></p>
    </article>`).join('') : `<p class="empty-feed">${t('toast.noStory')}</p>`;
  renderTravelerFeeds();
}

$$('#journalTabs button').forEach(b => b.addEventListener('click', () => {
  $$('#journalTabs button').forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  state.journalTab = b.dataset.jtab;
  renderJournal();
}));

$('#journalFeed').addEventListener('click', async e => {
  const like = e.target.closest('[data-like]');
  if (like) {
    const i = +like.dataset.post;
    const s = postState[i];
    s.liked = !s.liked;
    s.likes = POSTS[i].likes + (s.liked ? 1 : 0);
    like.classList.toggle('is-liked', s.liked);
    like.querySelector('span').textContent = abbreviate(s.likes);
    return;
  }
  const share = e.target.closest('[data-share]');
  if (share) return toast(t('toast.linkCopied'));
  const save = e.target.closest('[data-save]');
  if (save) {
    const i = +save.dataset.post;
    postState[i].saved = !postState[i].saved;
    save.classList.toggle('is-liked', postState[i].saved);
    return toast(postState[i].saved ? t('toast.storySaved') : t('toast.unsaved'));
  }

  const jlike = e.target.closest('[data-jlike]');
  if (jlike) return toggleLike(jlike.dataset.jlike);

  const jcmt = e.target.closest('[data-jcmt]');
  if (jcmt) return openComments(jcmt.dataset.jcmt);

  const jshare = e.target.closest('[data-jshare]');
  if (jshare) return shareJournalPost(jshare.dataset.jshare);

  const jdel = e.target.closest('[data-jdel]');
  if (jdel) return deleteJournalPost(jdel.dataset.jdel);
});

/* ---------- unggah postingan ---------- */
$('#newPost').addEventListener('click', () => openPostPanel());
$('#postCancel').addEventListener('click', () => closePanel('post'));
$('#postBackdrop').addEventListener('click', () => closePanel('post'));

$('#postSend').addEventListener('click', async () => {
  const file = $('#postFile').files[0];
  if (!file) return toast(t('jr.pickFile'));
  if (file.size > 50 * 1024 * 1024) return toast(t('jr.tooBig'));
  if (!sb) return toast(t('jr.offline'));
  const btn = $('#postSend');
  const input = $('#postCaption');
  // Unggah dari bagian Jurnal Traveler suatu negara: pastikan tagar negara asal selalu ada.
  if (jtPendingCountry && COUNTRIES[jtPendingCountry] && !jtHasCountryTag(input.value, jtPendingCountry)) {
    input.value = ('#' + jtTagLabel(jtPendingCountry) + ' ' + input.value.trim()).trim();
  }
  const name = accountDisplayName();
  const caption = input.value.trim();
  // Unggah dari tab Jurnal utama: tagar negara wajib ada, supaya hanya masuk ke negara itu.
  if (![...jtTagsOf(caption)].some(tag => Object.keys(COUNTRIES).some(k => jtCountryTags(k).has(tag)))) {
    return toast(t('jr.mustTag'));
  }
  btn.disabled = true;
  try {
    const kind = file.type.startsWith('video') ? 'video' : 'photo';
    const ext = (file.name.split('.').pop() || (kind === 'video' ? 'mp4' : 'jpg')).toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    toast(t('jr.uploading'));
    const up = await sb.storage.from('journal').upload(path, file, { cacheControl: '31536000', upsert: false });
    if (up.error) return toast(t('jr.failed'));
    const url = sb.storage.from('journal').getPublicUrl(path).data.publicUrl;
    const ins = await sb.from('posts').insert({ name, kind, media_url: url, caption, owner_token: clientToken });
    if (ins.error) return toast(t('jr.failed'));
    jtPendingCountry = '';
    closePanel('post');
    toast(t('jr.posted'));
    loadJournal();
    renderFlightCard();
  } finally {
    btn.disabled = false;
  }
});

/* ---------- komentar ---------- */
$('#cmtBackdrop').addEventListener('click', () => closePanel('cmt'));
async function sendCommentEvent(body) {
  if (!sb || !cmtPostId) return false;
  const { data, error } = await sb.from('comments')
    .insert({ post_id: cmtPostId, name: accountDisplayName(), body })
    .select().single();
  if (error) { toast(t('jr.failed')); return false; }
  jComments.push(data);
  return true;
}

async function saveCommentEdit(id) {
  const c = jComments.find(x => x.id === id);
  if (!c || !cmtOwns(c)) return;
  const inp = $('#cmtEditInput');
  const text = (inp ? inp.value : cmtEditDraft).trim();
  if (!text) return toast(t('cp.emptyItem'));
  if (await sendCommentEvent(`[[edit:${id}]] ${text}`)) {
    cmtEditId = null; cmtEditDraft = '';
    renderComments();
    renderJournal();
  }
}

async function deleteComment(id) {
  const c = jComments.find(x => x.id === id);
  if (!c || !cmtOwns(c)) return;
  if (!confirm(t('jr.confirmDelCmt'))) return;
  if (await sendCommentEvent(`[[del:${id}]]`)) {
    if (cmtEditId === id) { cmtEditId = null; cmtEditDraft = ''; }
    renderComments();
    renderJournal();
  }
}

async function toggleCommentLike(id) {
  const model = cmtModel(cmtPostId);
  const info = model.likeInfo(model.base.get(id) || { id });
  const body = `[[${info.mine ? 'unlike' : 'like'}:${id}:${clientToken}]]`;
  if (await sendCommentEvent(body)) renderComments();
}

const cmtListEl = $('#cmtList');
if (cmtListEl) {
  cmtListEl.addEventListener('input', e => {
    if (e.target && e.target.id === 'cmtEditInput') cmtEditDraft = e.target.value;
  });
  cmtListEl.addEventListener('click', async e => {
    const reply = e.target.closest('[data-creply]');
    if (reply) {
      cmtReplyTo = { id: reply.dataset.creply, name: reply.dataset.cname || t('jr.guest') };
      renderReplyTarget();
      const input = $('#cmtInput');
      if (input) input.focus();
      return;
    }
    const toggle = e.target.closest('[data-ctoggle]');
    if (toggle) {
      const id = toggle.dataset.ctoggle;
      if (cmtOpen.has(id)) cmtOpen.delete(id); else cmtOpen.add(id);
      renderComments();
      return;
    }
    const like = e.target.closest('[data-clike]');
    if (like) return toggleCommentLike(like.dataset.clike);
    const edit = e.target.closest('[data-cedit]');
    if (edit) {
      const c = jComments.find(x => x.id === edit.dataset.cedit);
      if (!c || !cmtOwns(c)) return;
      cmtEditId = c.id;
      cmtEditDraft = cmtParse(c).text || '';
      renderComments();
      return;
    }
    const cancel = e.target.closest('[data-ccancel]');
    if (cancel) { cmtEditId = null; cmtEditDraft = ''; renderComments(); return; }
    const save = e.target.closest('[data-csave]');
    if (save) return saveCommentEdit(save.dataset.csave);
    const del = e.target.closest('[data-cdel]');
    if (del) return deleteComment(del.dataset.cdel);
  });
}
const cmtReplyCancelBtn = $('#cmtReplyCancel');
if (cmtReplyCancelBtn) cmtReplyCancelBtn.addEventListener('click', () => {
  cmtReplyTo = null;
  renderReplyTarget();
});
$('#cmtSend').addEventListener('click', async () => {
  const body = $('#cmtInput').value.trim();
  if (!body || !cmtPostId || !sb) return;
  const name = accountDisplayName();
  const row = { post_id: cmtPostId, name, body };
  if (cmtReplyTo) {
    if (jRepliesOk) row.parent_id = cmtReplyTo.id;
    else row.body = `[[re:${cmtReplyTo.id}]] ${body}`;
  }
  const { data, error } = await sb.from('comments').insert(row).select().single();
  if (error) return toast(t('jr.failed'));
  jComments.push(data);
  $('#cmtInput').value = '';
  cmtReplyTo = null;
  cmtEditId = null; cmtEditDraft = '';
  renderComments();
  renderJournal();
});

/* ============================================================
   CHECKPOINT & TRAVEL NOTES
   ============================================================ */
const DEFAULT_ITEMS = [
  { key: 'cp.item3', done: false }, { key: 'cp.item5', done: false }, { key: 'cp.item6', done: false },
];

const trip = loadJSON('navora:trip', null) || { title: null, date: null, flag: '🇹🇭', items: DEFAULT_ITEMS.map(x => ({ ...x })) };
if (!Array.isArray(trip.items) || (trip.items.length === 6 && trip.items.every(it => it && /^cp\.item[1-6]$/.test(it.key || '')))) {
  trip.items = DEFAULT_ITEMS.map(x => ({ ...x }));
}
if (!trip.flag) trip.flag = '🇹🇭';
if (!trip.country || !COUNTRIES[trip.country]) {
  trip.country = Object.keys(COUNTRIES).find(k => COUNTRIES[k].flag === trip.flag) || 'thailand';
}

let notes = loadJSON('navora:notes', null);
if (!Array.isArray(notes)) {
  notes = [
    { id: 'n1', tagKey: 'cp.note1tag', titleKey: 'cp.note1title', textKey: 'cp.note1text' },
    { id: 'n2', tagKey: 'cp.note2tag', titleKey: 'cp.note2title', textKey: 'cp.note2text' },
  ];
}

const tripTitleText = () => trip.title || '';
const tripDateText = () => trip.date || '';
const itemText = it => it.text || (it.key ? t(it.key) : '');
const noteText = (n, f) => n[f] || (n[f + 'Key'] ? t(n[f + 'Key']) : '');

function updateChecklist() {
  const total = trip.items.length;
  const done = trip.items.filter(i => i.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $('#checkCount').textContent = fill(t('cp.done'), { a: done, b: total });
  $('#checkBar').style.width = pct + '%';
  $('#tripBar').style.width = pct + '%';
  $('#tripPct').textContent = pct + '%';
}

function renderChecklist() {
  const box = $('#checklist');
  if (!box) return;
  const titleEl = $('#tripTitle'), dateEl = $('#tripDate');
  titleEl.textContent = tripTitleText();
  titleEl.classList.toggle('is-empty', !tripTitleText());
  titleEl.dataset.ph = t('cp.tripTitleLabel');
  dateEl.textContent = tripDateText();
  dateEl.classList.toggle('is-empty', !tripDateText());
  dateEl.dataset.ph = t('cp.tripDateLabel');
  $('#tripFlag').textContent = trip.flag;
  box.innerHTML = trip.items.map((it, i) => `
    <li class="${it.done ? 'is-done' : ''}" data-i="${i}">
      <button class="check" data-check aria-label="${esc(itemText(it))}"><svg><use href="#ic-check"/></svg></button>
      <span data-label>${esc(itemText(it))}</span>
      <button class="mini" data-edit aria-label="${t('cp.edit')}"><svg><use href="#ic-pencil"/></svg></button>
      <button class="mini mini--danger" data-del aria-label="${t('cp.delete')}"><svg><use href="#ic-trash"/></svg></button>
    </li>`).join('');
  updateChecklist();
}

function renderFlagGrid() {
  const box = $('#flagGrid');
  if (!box) return;
  box.innerHTML = Object.entries(COUNTRIES).map(([k, c]) => `
    <button class="flag-opt ${k === trip.country ? 'is-active' : ''}" data-flag="${k}">
      <span class="flag-lg">${c.flag}</span>
      <span>${esc(cname(c))}</span>
    </button>`).join('');
}

function renderNotes() {
  const box = $('#noteList');
  if (!box) return;
  box.innerHTML = notes.length ? notes.map((n, i) => `
    <article class="note ${i % 2 ? 'note--alt' : ''}" data-i="${i}">
      <div class="note__head">
        <span class="note__tag">${esc(noteText(n, 'tag'))}</span>
        <span class="note__acts">
          <button class="mini" data-nedit aria-label="${t('cp.edit')}" title="${t('cp.edit')}"><svg><use href="#ic-pencil"/></svg></button>
          <button class="mini mini--danger" data-ndel aria-label="${t('cp.delete')}" title="${t('cp.delete')}"><svg><use href="#ic-trash"/></svg></button>
        </span>
      </div>
      <h4>${esc(noteText(n, 'title'))}</h4>
      <p>${esc(noteText(n, 'text'))}</p>
    </article>`).join('') : `<p class="empty-feed">${t('cp.noNotes')}</p>`;
}

/* ---------- panel ubah / tambah ---------- */
let editCtx = null;

function openPanel(name) {
  const sheet = $('#' + name + 'Sheet'), back = $('#' + name + 'Backdrop');
  if (!sheet || !back) return;
  back.hidden = false; sheet.hidden = false;
  requestAnimationFrame(() => {
    back.classList.add('is-open');
    sheet.classList.add('is-open');
    const first = sheet.querySelector('input, textarea');
    if (first) first.focus();
  });
}

function closePanel(name) {
  const sheet = $('#' + name + 'Sheet'), back = $('#' + name + 'Backdrop');
  if (!sheet || sheet.hidden) return;
  sheet.classList.remove('is-open');
  back.classList.remove('is-open');
  setTimeout(() => {
    if (!sheet.classList.contains('is-open')) { sheet.hidden = true; back.hidden = true; }
  }, 320);
}

function openEditor(mode, index = null) {
  editCtx = { mode, index };
  const isNote = mode === 'note';
  const isTrip = mode === 'trip';
  $('#editSheetTitle').textContent = isNote
    ? t(index == null ? 'cp.newNote' : 'cp.editNote')
    : isTrip ? t('cp.editTrip') : t(index == null ? 'cp.newItem' : 'cp.editItem');
  $('#fALabel').textContent = isTrip ? t('cp.tripTitleLabel') : isNote ? t('cp.noteTitle') : t('cp.itemName');
  $('#fBWrap').hidden = !(isNote || isTrip);
  $('#fBLabel').textContent = isTrip ? t('cp.tripDateLabel') : t('cp.noteBody');
  $('#fCWrap').hidden = !isNote;
  $('#fCLabel').textContent = t('cp.noteTag');
  $('#fB').rows = isTrip ? 1 : 4;

  let a = '', b = '', c = '';
  if (isNote && index != null) {
    const n = notes[index];
    a = noteText(n, 'title'); b = noteText(n, 'text'); c = noteText(n, 'tag');
  } else if (mode === 'item' && index != null) {
    a = itemText(trip.items[index]);
  } else if (isTrip) {
    a = tripTitleText(); b = tripDateText();
  }
  $('#fA').value = a;
  $('#fB').value = b;
  $('#fC').value = c;
  openPanel('edit');
}

$('#editSave').addEventListener('click', () => {
  if (!editCtx) return;
  const { mode, index } = editCtx;
  const a = $('#fA').value.trim();
  const b = $('#fB').value.trim();
  const c = $('#fC').value.trim();

  if (mode === 'note') {
    if (!a && !b) return toast(t('cp.emptyNote'));
    const title = a || t('cp.newNote');
    if (index == null) {
      notes.unshift({ id: 'n' + Date.now(), tag: c || t('cp.note1tag'), title, text: b });
      toast(t('cp.saved'));
    } else {
      const n = { ...notes[index], title, text: b };
      if (c) n.tag = c;
      notes[index] = n;
      toast(t('cp.saved'));
    }
    saveJSON('navora:notes', notes);
    renderNotes();
  } else if (mode === 'item') {
    if (!a) return toast(t('cp.emptyItem'));
    if (index == null) {
      trip.items.push({ text: a, done: false });
      saveJSON('navora:trip', trip);
      renderChecklist();
      toast(t('cp.itemAdded'));
    } else {
      const it = { ...trip.items[index], text: a };
      delete it.key;
      trip.items[index] = it;
      saveJSON('navora:trip', trip);
      renderChecklist();
      toast(t('cp.saved'));
    }
  } else if (mode === 'trip') {
    trip.title = a || null;
    trip.date = b || null;
    saveJSON('navora:trip', trip);
    renderChecklist();
    toast(t('cp.tripSaved'));
  }
  editCtx = null;
  closePanel('edit');
});

$('#editCancel').addEventListener('click', () => { editCtx = null; closePanel('edit'); });
$('#editBackdrop').addEventListener('click', () => { editCtx = null; closePanel('edit'); });

$('#checklist').addEventListener('click', e => {
  const li = e.target.closest('li[data-i]');
  if (!li) return;
  const i = +li.dataset.i;
  if (e.target.closest('[data-del]')) {
    trip.items.splice(i, 1);
    saveJSON('navora:trip', trip);
    renderChecklist();
    return toast(t('cp.itemDeleted'));
  }
  if (e.target.closest('[data-edit]')) return openEditor('item', i);
  trip.items[i].done = !trip.items[i].done;
  saveJSON('navora:trip', trip);
  li.classList.toggle('is-done', trip.items[i].done);
  updateChecklist();
});

$('#noteList').addEventListener('click', e => {
  const card = e.target.closest('[data-i]');
  if (!card) return;
  const i = +card.dataset.i;
  if (e.target.closest('[data-ndel]')) {
    notes.splice(i, 1);
    saveJSON('navora:notes', notes);
    renderNotes();
    return toast(t('cp.deleted'));
  }
  openEditor('note', i);
});

$('#newTrip').addEventListener('click', () => openEditor('note'));
$('#addNote').addEventListener('click', () => openEditor('note'));
$('#addItem').addEventListener('click', () => openEditor('item'));
$('#tripFlag').addEventListener('click', () => { renderFlagGrid(); openPanel('flag'); });
$('#flagBackdrop').addEventListener('click', () => closePanel('flag'));
$('#flagClose').addEventListener('click', () => closePanel('flag'));
$('#flagGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-flag]');
  if (!b) return;
  const k = b.dataset.flag;
  if (!COUNTRIES[k]) return;
  trip.country = k;
  trip.flag = COUNTRIES[k].flag;
  trip.title = null;
  saveJSON('navora:trip', trip);
  renderChecklist();
  renderFlagGrid();
  closePanel('flag');
  toast(t('cp.flagSaved'));
});
$('#editTrip').addEventListener('click', () => openEditor('trip'));
$('#tripDetail').addEventListener('click', () => openEditor('trip'));

/* ============================================================
   PROFIL
   ============================================================ */
$('#darkRow').addEventListener('click', () => {
  const on = !state.dark;
  applyDark(on);
  toast(on ? t('toast.darkOn') : t('toast.darkOff'));
});

$('#langBtn').addEventListener('click', openSheet);
$('#langBackdrop').addEventListener('click', closeSheet);
$$('[data-close-sheet]').forEach(b => b.addEventListener('click', closeSheet));
$$('.lang-opt').forEach(b => b.addEventListener('click', () => {
  applyLang(b.dataset.setLang);
  closeSheet();
  toast(t('toast.langChanged'));
}));

$$('.setting[data-soon-key]').forEach(b => b.addEventListener('click', () => {
  toast(fill(t('toast.soonTpl'), { x: t(b.dataset.soonKey) }));
}));

$$('[data-back-to-map]').forEach(b => b.addEventListener('click', () => showTab('peta')));
$('#logoutBtn').addEventListener('click', () => exitApp(true));

/* ============================================================
   PENERJEMAH
   ============================================================ */
const trNorm = s => String(s || '').toLowerCase().replace(/[.,!?;:¿¡]/g, '').replace(/\s+/g, ' ').trim();
const trMaps = {};
function trWordMap(lang) {
  if (trMaps[lang]) return trMaps[lang];
  const map = {};
  (typeof TR_WORDS !== 'undefined' ? TR_WORDS : []).forEach(row => {
    const k = trNorm(row[lang]);
    if (k && !(k in map)) map[k] = row;
  });
  return (trMaps[lang] = map);
}
const TR_LATIN = new Set(['id', 'en', 'vi', 'ms', 'fil', 'pt']);
/* Kamus offline hanya dipakai bila seluruh teks cocok persis dengan frasa/kata. */
function translateExact(text, from, to) {
  from = from || 'id';
  to = to || 'en';
  const clean = String(text || '').trim();
  if (!clean) return { text: '', ok: false };
  if (from === to) return { text: clean, ok: true };
  const norm = trNorm(clean);
  const phrases = typeof TR_PHRASES !== 'undefined' ? TR_PHRASES : [];
  const words = typeof TR_WORDS !== 'undefined' ? TR_WORDS : [];
  const ph = phrases.concat(words).find(p => trNorm(p[from]) === norm);
  if (ph && ph[to]) return { text: ph[to], ok: true };
  return { text: '', ok: false };
}
/* Terjemahan kata per kata offline, hanya cadangan bila terjemahan online gagal. */
function translateWords(text, from, to) {
  from = from || 'id';
  to = to || 'en';
  const clean = String(text || '').trim();
  if (!clean) return { text: '', ok: false };
  if (from === to) return { text: clean, ok: true };
  const map = trWordMap(from);
  const sep = (typeof TR_LANGS !== 'undefined' && TR_LANGS[to] && TR_LANGS[to].sep) || ' ';
  let hit = 0;
  const out = [];
  clean.split(/\s+/).forEach(tok => {
    const lead = (tok.match(/^[^\p{L}\p{N}]+/u) || [''])[0];
    const tail = (tok.match(/[^\p{L}\p{N}]+$/u) || [''])[0];
    const core = tok.slice(lead.length, tok.length - tail.length).toLowerCase();
    const row = map[core];
    if (row && row[to] !== undefined) {
      hit++;
      if (row[to]) out.push(lead + row[to] + tail);
      return;
    }
    out.push(tok);
  });
  if (!hit) return { text: '', ok: false };
  let res = out.join(sep);
  if (TR_LATIN.has(to)) res = res.charAt(0).toUpperCase() + res.slice(1);
  return { text: res, ok: true };
}
function translate(text, from, to) {
  const exact = translateExact(text, from, to);
  if (exact.text) return exact;
  return translateWords(text, from, to);
}

/* Terjemahan online memakai Azure AI Translator (paket gratis F0).
   Kunci diatur di config.js. Bila kosong atau gagal, kamus offline tetap dipakai. */
const AZURE_LANG = { id: 'id', en: 'en', th: 'th', vi: 'vi', ms: 'ms', fil: 'fil', km: 'km', lo: 'lo', my: 'my', pt: 'pt' };
function azureConfigured() {
  const c = window.NAVORA_CONFIG || {};
  return !!(c.AZURE_TRANSLATOR_KEY && c.AZURE_TRANSLATOR_REGION);
}
async function translateAzure(text, from, to) {
  const c = window.NAVORA_CONFIG || {};
  const url = 'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=' +
    encodeURIComponent(AZURE_LANG[from] || from) + '&to=' + encodeURIComponent(AZURE_LANG[to] || to);
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Ocp-Apim-Subscription-Key': c.AZURE_TRANSLATOR_KEY,
      'Ocp-Apim-Subscription-Region': c.AZURE_TRANSLATOR_REGION,
    },
    body: JSON.stringify([{ Text: String(text || '') }]),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const d = await res.json();
  return (d && d[0] && d[0].translations && d[0].translations[0] && d[0].translations[0].text) || '';
}
/* Terjemahan hasil sinkronisasi (Azure/MyMemory) + MyMemory langsung tanpa kunci. */
function syncTranslation(text, from, to) {
  const tr = window.NAVORA_SYNC && window.NAVORA_SYNC.translations;
  const cache = tr && tr.cache;
  if (!cache) return null;
  const key = from + '|' + to + '|' + String(text || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const row = cache[key];
  return (row && row.text) ? row : null;
}
function trDecode(s) {
  const named = { quot: '"', apos: "'", amp: '&', lt: '<', gt: '>', nbsp: ' ' };
  return String(s || '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, k) => {
    if (k[0] === '#') {
      const n = k[1].toLowerCase() === 'x' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    const v = named[k.toLowerCase()];
    return v !== undefined ? v : m;
  });
}
/* Pecah teks panjang menjadi potongan pendek (batas MyMemory sekitar 500 karakter). */
function trChunks(text, max) {
  max = max || 450;
  const out = [];
  String(text || '').split(/\r?\n/).forEach(line => {
    if (!line.trim()) { out.push(''); return; }
    let cur = '';
    const parts = line.match(/[^.!?…]+[.!?…]*\s*|[.!?…]+\s*/g) || [line];
    parts.forEach(part => {
      if ((cur + part).length > max && cur.trim()) { out.push(cur.trim()); cur = ''; }
      if (part.length > max) {
        part.split(/\s+/).forEach(w => {
          if ((cur + ' ' + w).trim().length > max && cur.trim()) { out.push(cur.trim()); cur = ''; }
          cur = cur ? cur + ' ' + w : w;
        });
      } else {
        cur += part;
      }
    });
    if (cur.trim()) out.push(cur.trim());
  });
  return out;
}
async function translateMyMemory(text, from, to) {
  const chunks = trChunks(text);
  const lines = [];
  for (const chunk of chunks) {
    if (!chunk) { lines.push(''); continue; }
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(chunk) +
      '&langpair=' + encodeURIComponent(from + '|' + to);
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = await res.json();
    const out = d && d.responseData && d.responseData.translatedText;
    if (!out || Number(d.responseStatus) !== 200 || /MYMEMORY WARNING/i.test(String(out))) throw new Error('no translation');
    const clean = trDecode(out).trim();
    if (!clean || clean.toLowerCase() === chunk.toLowerCase()) throw new Error('no translation');
    lines.push(clean);
  }
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
let trSeq = 0;
async function runTranslate() {
  const outEl = $('#transOutput');
  const srcEl = $('#transSource');
  const inputEl = $('#transInput');
  const text = inputEl ? inputEl.value : '';
  const normText = String(text || '').trim();
  const seq = ++trSeq;
  if (!normText) {
    outEl.textContent = t('tr.empty');
    outEl.classList.add('is-muted');
    if (srcEl) srcEl.textContent = '';
    return { text: '', ok: false };
  }
  const exact = translateExact(normText, state.transLang, state.transTo);
  if (exact.text) {
    outEl.textContent = exact.text;
    outEl.classList.remove('is-muted');
    if (srcEl) srcEl.textContent = t('tr.offline');
    return exact;
  }
  const cached = syncTranslation(normText, state.transLang, state.transTo);
  if (cached) {
    outEl.textContent = cached.text;
    outEl.classList.remove('is-muted');
    if (srcEl) srcEl.textContent = cached.source === 'Azure AI Translator' ? t('tr.online') : t('tr.cache');
    return { text: cached.text, ok: true, online: true };
  }
  outEl.textContent = t('tr.translating');
  outEl.classList.add('is-muted');
  let onlineOut = '';
  let onlineSrc = '';
  if (azureConfigured()) {
    try {
      const out = await translateAzure(normText, state.transLang, state.transTo);
      if (seq !== trSeq) return { text: out, ok: !!out };
      if (out) { onlineOut = out; onlineSrc = t('tr.online'); }
    } catch (e) { /* lanjut ke MyMemory */ }
    if (seq !== trSeq) return { text: '', ok: false };
  }
  if (!onlineOut) {
    try {
      const out = await translateMyMemory(normText, state.transLang, state.transTo);
      if (seq !== trSeq) return { text: out, ok: !!out };
      if (out) { onlineOut = out; onlineSrc = t('tr.mymemory'); }
    } catch (e) { /* lanjut ke kamus offline */ }
    if (seq !== trSeq) return { text: '', ok: false };
  }
  if (onlineOut) {
    outEl.textContent = onlineOut;
    outEl.classList.remove('is-muted');
    if (srcEl) srcEl.textContent = onlineSrc;
    return { text: onlineOut, ok: true, online: true };
  }
  const words = translateWords(normText, state.transLang, state.transTo);
  if (words.text) {
    outEl.textContent = words.text;
    outEl.classList.remove('is-muted');
    if (srcEl) srcEl.textContent = t('tr.offline');
    return words;
  }
  outEl.textContent = t('tr.notFound');
  outEl.classList.add('is-muted');
  if (srcEl) srcEl.textContent = azureConfigured() ? t('tr.offlineMode') : t('tr.offline');
  return { text: '', ok: false };
}
/* Sebagian browser/pengelola sandi bisa mengganti isi kotak teks dengan deretan garis bawah. */
let transLast = '';
const _transInputEl = $('#transInput');
if (_transInputEl) {
  transLast = _transInputEl.value;
  _transInputEl.addEventListener('input', () => {
    const raw = _transInputEl.value;
    if (raw.length >= 4 && /^[_\s]+$/.test(raw) && !/[A-Za-z0-9]/.test(raw)) {
      _transInputEl.value = transLast;
      return;
    }
    const clean = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '').replace(/_{4,}/g, '');
    if (clean !== raw) _transInputEl.value = clean;
    transLast = _transInputEl.value;
  });
}

function renderTransTarget() {
  const sel = $('#transTarget');
  if (!sel || typeof TR_LANGS === 'undefined') return;
  sel.innerHTML = Object.entries(TR_LANGS)
    .map(([k, l]) => `<option value="${k}">${l.flag} ${esc(l.name)}</option>`).join('');
  sel.value = state.transTo;
}

$('#transBtn').addEventListener('click', () => {
  runTranslate();
  toast(t('toast.translated'));
});

$('#transClear').addEventListener('click', () => {
  $('#transInput').value = '';
  transLast = '';
  $('#transInput').focus();
  $('#transOutput').textContent = '';
  $('#transOutput').classList.remove('is-muted');
});

$('#transTarget').addEventListener('change', e => {
  state.transTo = e.target.value;
  if (state.transTo === state.transLang) {
    state.transLang = state.transLang === 'id' ? 'en' : 'id';
    $$('.lang-pill').forEach(x => x.classList.toggle('is-active', x.dataset.lang === state.transLang));
  }
  renderPhrases();
  runTranslate();
});

$$('.lang-pill').forEach(p => p.addEventListener('click', () => {
  if (p.classList.contains('is-active')) return;
  state.transLang = p.dataset.lang;
  if (state.transTo === state.transLang) {
    state.transTo = state.transLang === 'id' ? 'en' : 'id';
    const sel = $('#transTarget');
    if (sel) sel.value = state.transTo;
  }
  $$('.lang-pill').forEach(x => x.classList.toggle('is-active', x === p));
  renderPhrases();
  runTranslate();
}));

$('#swapLang').addEventListener('click', () => {
  const outEl = $('#transOutput');
  const prevOut = outEl.classList.contains('is-muted') ? '' : outEl.textContent;
  const swapPair = state.transTo === 'id' || state.transTo === 'en';
  if (swapPair) {
    const oldFrom = state.transLang;
    state.transLang = state.transTo;
    state.transTo = oldFrom;
  } else {
    state.transLang = state.transLang === 'id' ? 'en' : 'id';
  }
  $$('.lang-pill').forEach(x => x.classList.toggle('is-active', x.dataset.lang === state.transLang));
  const sel = $('#transTarget');
  if (sel) sel.value = state.transTo;
  if (swapPair && prevOut) { $('#transInput').value = prevOut; transLast = prevOut; }
  renderPhrases();
  runTranslate();
  toast(t('toast.langChanged'));
});

$('#copyBtn').addEventListener('click', async () => {
  const outEl = $('#transOutput');
  if (outEl.classList.contains('is-muted')) return;
  const text = outEl.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    toast(t('toast.copied'));
  } catch {
    toast(t('toast.copyFail'));
  }
});

$('#speakBtn').addEventListener('click', () => {
  const outEl = $('#transOutput');
  const text = outEl.textContent.trim();
  if (!text || outEl.classList.contains('is-muted')) return toast(t('tr.empty'));
  const meta = (typeof TR_LANGS !== 'undefined' && TR_LANGS[state.transTo]) || { speech: 'en-GB' };
  speakText(text, meta.speech, { missing: t('tr.voiceMissing') });
});

function renderPhrases() {
  const box = $('#phrases');
  if (!box) return;
  const list = typeof TR_PHRASES !== 'undefined' ? TR_PHRASES : [];
  box.innerHTML = list.map((p, i) => {
    const tr = state.transTo === 'id' ? p.en : (p[state.transTo] || p.en);
    return `<button class="phrase" data-ph="${i}">
      <span class="phrase__txt"><b>${esc(p.id)}</b><span>${esc(tr)}</span></span>
      <svg><use href="#ic-speaker"/></svg>
    </button>`;
  }).join('');
}

$('#phrases').addEventListener('click', e => {
  const b = e.target.closest('.phrase');
  if (!b) return;
  const list = typeof TR_PHRASES !== 'undefined' ? TR_PHRASES : [];
  const p = list[+b.dataset.ph];
  if (!p) return;
  $('#transInput').value = p.id;
  transLast = p.id;
  state.transLang = 'id';
  $$('.lang-pill').forEach(x => x.classList.toggle('is-active', x.dataset.lang === 'id'));
  runTranslate().then(res => {
    if (res && res.text) {
      const meta = (typeof TR_LANGS !== 'undefined' && TR_LANGS[state.transTo]) || { speech: 'en-GB' };
      speakText(res.text, meta.speech, { missing: t('tr.voiceMissing') });
    }
  });
  toast(t('toast.phraseDone'));
});

/* ============================================================
   TOMBOL KEMBALI & KEYBOARD
   ============================================================ */
$$('[data-back]').forEach(b => b.addEventListener('click', () => closePush()));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#editSheet') && !$('#editSheet').hidden) { editCtx = null; closePanel('edit'); return; }
  if ($('#flagSheet') && !$('#flagSheet').hidden) { closePanel('flag'); return; }
  if (!$('#langSheet').hidden) { closeSheet(); return; }
  if (!$('#suggest').hidden) { $('#suggest').hidden = true; return; }
  closePush();
});

/* ============================================================
   AKSES ADMIN TERSEMBUNYI
   Dipicu dengan mengetuk bintang logo di layar awal 7 kali cepat.
   ============================================================ */
const ADM_COUNTRIES = [
  ['thailand', 'Thailand'], ['indonesia', 'Indonesia'], ['vietnam', 'Vietnam'],
  ['malaysia', 'Malaysia'], ['singapura', 'Singapura'], ['filipina', 'Filipina'],
  ['kamboja', 'Kamboja'], ['laos', 'Laos'], ['myanmar', 'Myanmar'],
  ['brunei', 'Brunei'], ['timorleste', 'Timor-Leste'],
];
const admCountryName = k => (ADM_COUNTRIES.find(c => c[0] === k) || [k, k])[1];
const ADM_SECTIONS = { food: 'Makanan khas', tradition: 'Tradisi', gift: 'Oleh-oleh', language: 'Bahasa' };
const admDbHint = m => (/audio_url|section|constraint/i.test(m || '')
  ? m + ' Jalankan file supabase-update-bahasa.sql di Supabase dulu.' : m);
let admBound = false;

function admSetMsg(sel, text, ok) {
  const el = $(sel);
  if (!el) return;
  el.textContent = text || '';
  el.classList.toggle('is-ok', !!ok);
}
const admMsg = (text, ok) => admSetMsg('#aMsg', text, ok);
const admFormMsg = (text, ok) => admSetMsg('#aFormMsg', text, ok);
const admWisataMsg = (text, ok) => admSetMsg('#aWisataMsg', text, ok);

function admShowLogin(text) {
  $('#aLogin').hidden = false;
  $('#aPanel').hidden = true;
  $('#aLogout').hidden = true;
  $('#aWho').textContent = '';
  admMsg(text || '');
}
function admSetTab(tab) {
  $$('#aTabs button').forEach(x => x.classList.toggle('is-active', x.dataset.atab === tab));
  const panes = { hotel: '#aTabHotel', pesawat: '#aTabPesawat', foto: '#aTabFoto', isi: '#aTabIsi', wisata: '#aTabWisata', jurnal: '#aTabJurnal' };
  Object.keys(panes).forEach(k => { const el = $(panes[k]); if (el) el.hidden = k !== tab; });
  if (tab === 'hotel') { admRenderHotelLink(); admRenderHotelList(); if (typeof renderAdminHotelChats === 'function') renderAdminHotelChats(); }
  if (tab === 'pesawat') admRenderFlightLink();
  if (tab === 'foto') admRenderPhotos();
  if (tab === 'wisata') { const wc = $('#aWisataCountry'); if (wc && !wc.options.length) wc.innerHTML = admCountryOptions(); admRenderWisataList(); }
  if (tab === 'isi') admLoadEntries();
  if (tab === 'jurnal') admLoadPosts();
}
function admShowPanel(who) {
  ensureAdminAccounts();
  $('#aLogin').hidden = true;
  $('#aPanel').hidden = false;
  $('#aLogout').hidden = false;
  $('#aWho').textContent = who || '';
  jIsAdmin = true;
  adminCheckPromise = Promise.resolve();
  renderJournal();
  renderTravelerFeeds();
  admSetTab('hotel');
}
function admOpenLocal(user) {
  admShowPanel((user.adminNo ? 'Admin ' + user.adminNo + ' · ' : '') + (user.name || user.email));
}
function admBind() {
  if (admBound) return;
  admBound = true;
  $('#aCountry').innerHTML = ADM_COUNTRIES.map(([k, n]) => `<option value="${k}">${n}</option>`).join('');

  $('#aLogin').addEventListener('submit', async e => {
    e.preventDefault();
    ensureAdminAccounts();
    const email = $('#aEmail').value.trim().toLowerCase();
    const password = $('#aPass').value;
    if (!email || !password) return admMsg('Isi email/username dan kata sandi.');
    const local = authFind(email);
    if (local && String(local.role || '').toLowerCase() === 'admin') {
      if (local.pass !== authHash(password)) return admMsg('Kata sandi admin salah.');
      $('#aPass').value = '';
      admMsg('');
      admOpenLocal(local);
      return;
    }
    if (!sb) return admMsg('Username atau kata sandi admin salah.');
    admMsg('Memeriksa...');
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return admMsg('Gagal masuk: ' + error.message);
    admMsg('');
    $('#aPass').value = '';
    admOpenPanel();
  });

  $('#aLogout').addEventListener('click', async () => {
    if (sb) await sb.auth.signOut();
    jIsAdmin = false;
    admShowLogin('Kamu sudah keluar.');
  });

  $('#aClose').addEventListener('click', admClose);

  $$('#aTabs button').forEach(b => b.addEventListener('click', () => {
    if (!isLocalAdmin()) return;
    admSetTab(b.dataset.atab);
  }));

  $('#aForm').addEventListener('submit', admSaveEntry);
  $('#aEntries').addEventListener('click', admDeleteEntry);
  $('#aPostList').addEventListener('click', admDeletePost);
  const wCountry = $('#aWisataCountry');
  if (wCountry) wCountry.innerHTML = admCountryOptions();
  const wForm = $('#aWisataForm');
  if (wForm) wForm.addEventListener('submit', admSaveWisata);
  const wList = $('#aWisataList');
  if (wList) wList.addEventListener('click', admDeleteWisata);

  const sec = $('#aSection');
  const syncAudioField = () => { $('#aAudioWrap').hidden = sec.value !== 'language'; };
  sec.addEventListener('change', syncAudioField);
  syncAudioField();
}

async function admOpenPanel() {
  if (!sb) return admShowLogin();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return admShowLogin();
  const { data: prof, error } = await sb.from('profiles').select('is_admin').eq('id', user.id).maybeSingle();
  if (error || !prof || !prof.is_admin) {
    await sb.auth.signOut();
    return admShowLogin('Akun ini bukan admin.');
  }
  admShowPanel(user.email || '');
}

async function admLoadEntries() {
  const box = $('#aEntries');
  if (!box || !sb) return;
  const { data, error } = await sb.from('guide_entries').select('*').order('created_at', { ascending: false });
  if (error) { box.innerHTML = `<p class="adm-empty">Gagal memuat: ${esc(error.message)}</p>`; return; }
  if (!data.length) { box.innerHTML = '<p class="adm-empty">Belum ada isi tambahan.</p>'; return; }
  box.innerHTML = data.map(en => {
    const sec = ADM_SECTIONS[en.section] || en.section;
    const audio = en.section === 'language' ? (en.audio_url ? ' · Audio' : ' · Suara otomatis') : '';
    return `<article class="adm-item">
      ${en.photo_url ? `<img src="${esc(en.photo_url)}" alt="">` : ''}
      <div class="adm-item__txt">
        <b>${esc(en.title)}</b>
        <small>${esc(admCountryName(en.country_key))} · ${esc(sec)}${audio}</small>
        ${en.body ? `<p>${esc(en.body)}</p>` : ''}
      </div>
      <button class="adm-del" data-adel="${en.id}">Hapus</button>
    </article>`;
  }).join('');
}

async function admSaveEntry(e) {
  e.preventDefault();
  if (!sb) return admFormMsg('Penyimpanan online belum diatur.');
  const title = $('#aTitle').value.trim();
  if (!title) return admFormMsg('Judul tidak boleh kosong.');
  const btn = $('#aSave');
  btn.disabled = true;
  admFormMsg('Menyimpan...');
  let photoUrl = null;
  const file = $('#aPhoto').files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) { btn.disabled = false; return admFormMsg('Foto terlalu besar. Maksimal 10 MB.'); }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    const up = await sb.storage.from('guide').upload(path, file, { cacheControl: '31536000', upsert: false });
    if (up.error) { btn.disabled = false; return admFormMsg('Gagal unggah foto: ' + up.error.message); }
    photoUrl = sb.storage.from('guide').getPublicUrl(path).data.publicUrl;
  }
  const section = $('#aSection').value;
  let audioUrl = null;
  const audioFile = section === 'language' ? $('#aAudio').files[0] : null;
  if (audioFile) {
    if (audioFile.size > 8 * 1024 * 1024) { btn.disabled = false; return admFormMsg('Audio terlalu besar. Maksimal 8 MB.'); }
    const ext = (audioFile.name.split('.').pop() || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = 'audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    const upA = await sb.storage.from('guide').upload(path, audioFile, { cacheControl: '31536000', upsert: false });
    if (upA.error) { btn.disabled = false; return admFormMsg('Gagal unggah audio: ' + upA.error.message); }
    audioUrl = sb.storage.from('guide').getPublicUrl(path).data.publicUrl;
  }
  const row = {
    country_key: $('#aCountry').value,
    section,
    title,
    body: $('#aBody').value.trim(),
    photo_url: photoUrl,
  };
  if (audioUrl) row.audio_url = audioUrl;
  const ins = await sb.from('guide_entries').insert(row);
  btn.disabled = false;
  if (ins.error) return admFormMsg('Gagal menyimpan: ' + admDbHint(ins.error.message));
  admFormMsg('Tersimpan.', true);
  $('#aTitle').value = '';
  $('#aBody').value = '';
  $('#aPhoto').value = '';
  $('#aAudio').value = '';
  admLoadEntries();
  loadGuideEntries();
  loadWisataPlaces();
}

async function admDeleteEntry(e) {
  const b = e.target.closest('[data-adel]');
  if (!b || !sb) return;
  if (!confirm('Hapus isi ini?')) return;
  const { error } = await sb.from('guide_entries').delete().eq('id', b.dataset.adel);
  if (error) return admFormMsg('Gagal menghapus: ' + error.message);
  admLoadEntries();
  loadGuideEntries();
}

function admRenderWisataList() {
  const box = $('#aWisataList'); if (!box) return;
  if (!wPlaces.length) { box.innerHTML = '<p class="adm-empty">Belum ada tempat wisata tambahan.</p>'; return; }
  box.innerHTML = wPlaces.map(w => {
    const c = COUNTRIES[w.country_key]; const cnameL = c ? (c.flag + ' ' + (typeof cname==='function'?cname(c):w.country_key)) : w.country_key;
    return `<article class="adm-item">
      ${w.photo_url ? `<img src="${esc(w.photo_url)}" alt="">` : ''}
      <div class="adm-item__txt">
        <b>${esc(w.name)}</b>
        <small>${esc(cnameL)}${w.city ? ' · ' + esc(w.city) : ''}</small>
        ${w.desc ? `<p>${esc(w.desc)}</p>` : ''}
      </div>
      <button class="adm-del" data-adelw="${w.id}">Hapus</button>
    </article>`;
  }).join('');
}

async function admSaveWisata(e) {
  e.preventDefault();
  if (!sb) return admWisataMsg('Penyimpanan online belum diatur.');
  const name = $('#aWisataName').value.trim();
  if (!name) return admWisataMsg('Nama tidak boleh kosong.');
  const btn = $('#aWisataSave'); if (btn) btn.disabled = true;
  admWisataMsg('Menyimpan...');
  let photoUrl = null;
  const file = $('#aWisataPhoto').files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) { if (btn) btn.disabled = false; return admWisataMsg('Foto terlalu besar. Maksimal 10 MB.'); }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
    const up = await sb.storage.from('guide').upload(path, file, { cacheControl: '31536000', upsert: false });
    if (up.error) { if (btn) btn.disabled = false; return admWisataMsg('Gagal unggah foto: ' + up.error.message); }
    photoUrl = sb.storage.from('guide').getPublicUrl(path).data.publicUrl;
  }
  const row = {
    country_key: $('#aWisataCountry').value || 'indonesia',
    name,
    city: $('#aWisataCity').value.trim(),
    desc: $('#aWisataDesc').value.trim(),
    fact: $('#aWisataFact').value.trim(),
  };
  if (photoUrl) row.photo_url = photoUrl;
  const ins = await sb.from('wisata_places').insert(row);
  if (btn) btn.disabled = false;
  if (ins.error) return admWisataMsg('Gagal menyimpan: ' + (ins.error.message || ''));
  admWisataMsg('Tersimpan.', true);
  $('#aWisataName').value = '';
  $('#aWisataCity').value = '';
  $('#aWisataDesc').value = '';
  $('#aWisataFact').value = '';
  $('#aWisataPhoto').value = '';
  await loadWisataPlaces();
  admRenderWisataList();
}

async function admDeleteWisata(e) {
  const b = e.target.closest('[data-adelw]');
  if (!b || !sb) return;
  if (!confirm('Hapus tempat wisata ini?')) return;
  const { error } = await sb.from('wisata_places').delete().eq('id', b.dataset.adelw);
  if (error) return admWisataMsg('Gagal menghapus: ' + error.message);
  await loadWisataPlaces();
  admRenderWisataList();
}

async function admLoadPosts() {
  const box = $('#aPostList');
  if (!box || !sb) return;
  box.innerHTML = '<p class="adm-empty">Memuat...</p>';
  const { data, error } = await sb.from('posts').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) { box.innerHTML = `<p class="adm-empty">Gagal memuat: ${esc(error.message)}</p>`; return; }
  if (!data.length) { box.innerHTML = '<p class="adm-empty">Belum ada postingan jurnal.</p>'; return; }
  const ids = data.map(p => p.id);
  const [lk, cm] = await Promise.all([
    sb.from('likes').select('post_id').in('post_id', ids),
    sb.from('comments').select('post_id').in('post_id', ids),
  ]);
  const likes = lk.data || [];
  const cmts = cm.data || [];
  box.innerHTML = data.map(p => {
    const media = p.kind === 'video'
      ? `<video src="${esc(p.media_url)}" muted playsinline preload="metadata"></video>`
      : `<img src="${esc(p.media_url)}" alt="">`;
    const lc = likes.filter(x => x.post_id === p.id).length;
    const cc = cmts.filter(x => x.post_id === p.id).length;
    return `<article class="adm-item">
      ${media}
      <div class="adm-item__txt">
        <b>${esc(p.name || 'Tamu')}</b>
        <small>${new Date(p.created_at).toLocaleString('id-ID')} · ${p.kind === 'video' ? 'Video' : 'Foto'} · ♥ ${lc} · 💬 ${cc}</small>
        ${p.caption ? `<p>${esc(p.caption)}</p>` : ''}
      </div>
      <button class="adm-del" data-adelpost="${p.id}">Hapus</button>
    </article>`;
  }).join('');
}

async function admDeletePost(e) {
  const b = e.target.closest('[data-adelpost]');
  if (!b || !sb) return;
  if (!confirm('Hapus postingan ini?')) return;
  const { error } = await sb.from('posts').delete().eq('id', b.dataset.adelpost);
  if (error) return alert('Gagal menghapus: ' + error.message);
  admLoadPosts();
  loadJournal();
}

async function openAdmin() {
  admBind();
  ensureAdminAccounts();
  const adm = $('#adm');
  adm.hidden = false;
  requestAnimationFrame(() => adm.classList.add('is-open'));
  const cu = currentUser();
  if (cu && String(cu.role || '').toLowerCase() === 'admin') return admOpenLocal(cu);
  if (!sb) return admShowLogin('');
  const { data } = await sb.auth.getSession();
  if (data.session) admOpenPanel(); else admShowLogin();
}

function admClose() {
  const adm = $('#adm');
  if (!adm || adm.hidden) return;
  adm.classList.remove('is-open');
  setTimeout(() => { adm.hidden = true; }, 220);
  loadGuideEntries();
  jIsAdmin = false;
  adminCheckPromise = null;
  ensureAdminFlag();
  loadJournal();
}

(function initSecretGate() {
  const star = $('.splash__logo');
  if (!star) return;
  let taps = [];
  const tap = () => {
    const now = Date.now();
    taps = taps.filter(t => now - t <= 3500);
    taps.push(now);
    if (taps.length >= 7) { taps = []; openAdmin(); }
  };
  star.addEventListener('pointerdown', tap);
  star.addEventListener('keydown', e => { if (e.key === 'Enter') tap(); });
})();

/* ============================================================
   TEMPAT WISATA + FOTO KHUSUS ADMIN + CEK KEBERANGKATAN PESAWAT
   (ditambahkan tanpa mengubah data negara/kuliner/budaya lama)
   ============================================================ */
const PHOTOS_KEY = 'navora:photos';
const SAVED_PLACES_KEY = 'navora:saved-places';
const FLY_KEY = 'navora:flight-link';
const FLY_DEFAULT = { url: '', label: '' };
function flyConfig() {
  const cfg = loadJSON(FLY_KEY, null);
  return { cfg: { url: '', label: (cfg && cfg.label) || '' }, custom: false };
}
let savedPlaces = loadJSON(SAVED_PLACES_KEY, {});
if (!savedPlaces || typeof savedPlaces !== 'object' || Array.isArray(savedPlaces)) savedPlaces = {};

function isLocalAdmin() {
  const u = currentUser();
  if (u && String(u.role || '').toLowerCase() === 'admin') return true;
  return !!jIsAdmin;
}
function photosAll() {
  const p = loadJSON(PHOTOS_KEY, {});
  return (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
}
function photoOf(id) { return photosAll()[id] || ''; }
function savePhoto(id, dataUrl) {
  if (!isLocalAdmin()) { toast(t('flights.adminOnly')); return false; }
  if (!id || !dataUrl) return false;
  const p = photosAll(); p[id] = dataUrl;
  try { saveJSON(PHOTOS_KEY, p); }
  catch { toast(t('wz.photoErr')); return false; }
  toast(t('wz.photoSaved'));
  refreshPhotoFrames(id);
  return true;
}
/* Perkecil foto sebelum disimpan agar muat di penyimpanan browser. */
function readImageScaled(file, cb) {
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    const raw = String(fr.result || '');
    const img = new Image();
    img.onload = () => {
      try {
        const max = 960;
        const scale = Math.min(1, max / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        const out = cv.toDataURL('image/jpeg', 0.78);
        cb(out.length < raw.length ? out : raw);
      } catch { cb(raw); }
    };
    img.onerror = () => cb(raw);
    img.src = raw;
  };
  fr.readAsDataURL(file);
}
function removePhoto(id) {
  if (!isLocalAdmin()) { toast(t('flights.adminOnly')); return; }
  const p = photosAll(); delete p[id];
  saveJSON(PHOTOS_KEY, p);
  toast(t('wz.photoRemoved'));
  refreshPhotoFrames(id);
}
function refreshPhotoFrames(id) {
  if (state.detail) renderDetailWisata(state.detail);
  renderDetailGuide && state.detail && renderDetailGuide(state.detail);
  if (state.guide) renderGuide();
  renderSavedPanel();
  const hc = $('#hotelCard'); if (hc && typeof renderHotels === 'function') renderHotels();
  if (typeof admRenderFotoPreview === 'function') admRenderFotoPreview();
}
function photoFrameHtml(id, name, kind) {
  /* Tombol ganti foto TIDAK dirender di halaman publik. Penggantian foto
     hanya dilakukan admin lewat panel admin (tab Foto Wisata & Hotel). */
  const src = photoOf(id);
  const body = src
    ? `<img class="photo-frame__img" src="${esc(src)}" alt="${esc(name || '')}" loading="lazy">`
    : `<span class="photo-frame__empty">${esc(t('wz.photoNone'))}</span>`;
  return `<div class="photo-frame photo-frame--${esc(kind || 'place')}" data-photo-frame="${esc(id)}">${body}</div>`;
}
function findWisata(id) {
  const all = window.WISATA || {};
  for (const key of Object.keys(all)) {
    const list = all[key] || [];
    for (const w of list) if (w.id === id) return Object.assign({}, w, { country: key });
  }
  return null;
}
function toggleSavedPlace(id) {
  if (savedPlaces[id]) { delete savedPlaces[id]; toast(t('wz.unsavedToast')); }
  else { savedPlaces[id] = { at: Date.now() }; toast(t('wz.savedToast')); }
  saveJSON(SAVED_PLACES_KEY, savedPlaces);
  document.querySelectorAll('[data-wz-save="' + CSS.escape(id) + '"]').forEach(b => {
    b.classList.toggle('is-saved', !!savedPlaces[id]);
    b.textContent = savedPlaces[id] ? t('wz.unsave') : t('wz.save');
  });
  renderSavedPanel();
}
function wisataCardHtml(w, countryKey) {
  const pid = 'wz:' + w.id;
  const saved = !!savedPlaces[w.id];
  const localPhoto = photoOf(pid);
  const photoHtml = (localPhoto || w.photo_url)
    ? `<div class="photo-frame photo-frame--place" data-photo-frame="${esc(pid)}"><img class="photo-frame__img" src="${esc(localPhoto || w.photo_url)}" alt="${esc(w.name || '')}" loading="lazy"></div>`
    : photoFrameHtml(pid, w.name, 'place');
  return `<article class="wz-card" id="wz-${esc(w.id)}">
    ${photoHtml}
    <div class="wz-card__body">
      <h4>${esc(w.name)}</h4>
      <p class="wz-card__city">${esc(w.city)}</p>
      <p class="wz-card__desc">${esc(w.desc)}</p>
      <p class="wz-card__fact"><b>${esc(t('wz.fact'))}:</b> ${esc(w.fact)}</p>
      <div class="wz-acts">
        <button type="button" class="mini-btn wz-save ${saved ? 'is-saved' : ''}" data-wz-save="${esc(w.id)}">${esc(saved ? t('wz.unsave') : t('wz.save'))}</button>
        <button type="button" class="mini-btn wz-loc" data-wz-loc="${esc(w.id)}">${esc(t('wz.locBtn'))}</button>
      </div>
    </div>
  </article>`;
}
function openWisataLocation(id) {
  const w = findWisata(id);
  if (!w) return;
  const c = COUNTRIES[w.country];
  const body = $('#wzLocBody');
  if (!body) return;
  const title = $('#wzLocTitle');
  if (title) title.textContent = t('wz.locTitle');
  const pt = photoOf('wz:' + w.id) || w.photo_url || '';
  const countryLabel = c ? (c.flag + ' ' + cname(c)) : w.country;
  // Tanpa peta: data wisata hanya memuat kota/wilayah, bukan koordinat yang bisa di-zoom.
  body.innerHTML = `
    ${pt ? `<div class="wz-loc__photo"><img src="${esc(pt)}" alt="${esc(w.name)}" loading="lazy"></div>` : ''}
    <h4 class="wz-loc__name">${esc(w.name)}</h4>
    <dl class="wz-loc__list">
      <div><dt>${esc(t('wz.locCountry'))}</dt><dd>${esc(countryLabel)}</dd></div>
      <div><dt>${esc(t('wz.locArea'))}</dt><dd>${esc(w.city)}</dd></div>
      <div><dt>${esc(t('wz.locDesc'))}</dt><dd>${esc(w.desc)}</dd></div>
    </dl>
    <p class="wz-loc__fact"><b>${esc(t('wz.fact'))}:</b> ${esc(w.fact)}</p>
    <p class="wz-loc__note">${esc(t('wz.locNote'))}</p>`;
  openPanel('wzLoc');
}
function renderDetailWisata(key) {
  const box = $('#detailWisata');
  if (!box) return;
  const list = (window.WISATA && window.WISATA[key]) || [];
  if (!list.length) { box.innerHTML = ''; return; }
  const c = COUNTRIES[key];
  box.innerHTML = `<h3 class="detail-h detail-h--sec"><span>${esc(t('wz.title'))}</span> <span class="muted">${esc(c ? cname(c) : key)}</span></h3>
    ${photoFrameHtml('country:' + key, c ? cname(c) : key, 'country')}
    <div class="wz-grid">${list.map(w => wisataCardHtml(w, key)).join('')}</div>`;
}
function scrollToWisata(id) {
  setTimeout(() => {
    const el = document.getElementById('wz-' + id);
    const v = $('#view-detail');
    if (el && v) v.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' });
  }, 80);
}
function renderFlightCard() {
  const box = $('#flightCard');
  if (!box) return;
  const linkEl = box.querySelector('[data-flights-link]');
  if (linkEl) linkEl.remove();
  const emptyEl = box.querySelector('[data-flights-empty]');
  if (emptyEl) emptyEl.hidden = true;
  const noteEl = box.querySelector('[data-flights-default-note]');
  if (noteEl) { noteEl.hidden = false; noteEl.textContent = t('flights.defaultNote'); }
}
function openFlightDetail(r, ap) {
  const body = $('#flightDetailBody'); if (!body || !r) return;
  const title = $('#flightDetailTitle'); if (title) title.textContent = t('flights.detailTitle');
  const seed = hashStr(ap.code + r.code);
  const gate = 'A' + (1 + (seed % 18));
  const term = 1 + (seed % 3);
  const note = r.status === 'delayed' ? t('flights.delayNote') : t('flights.ontimeNote');
  body.innerHTML = '<h4 class="flight-detail__code">' + esc(r.code) + '</h4>' +
    '<p class="zm-empty" style="text-align:left">' + esc(r.airline || '') + '</p>' +
    '<dl class="wz-loc__list">' +
    '<div><dt>' + esc(t('flights.colTime')) + '</dt><dd>' + pad(Math.floor(r.time / 60)) + ':' + pad(r.time % 60) + '</dd></div>' +
    '<div><dt>' + esc(t('flights.colDest')) + '</dt><dd>' + esc(r.destCity) + ' (' + esc(r.destCode) + ')</dd></div>' +
    '<div><dt>' + esc(t('flights.colStatus')) + '</dt><dd>' + esc(t('flights.st.' + r.status)) + '</dd></div>' +
    '<div><dt>' + esc(t('flights.gate')) + '</dt><dd>' + esc(gate) + '</dd></div>' +
    '<div><dt>' + esc(t('flights.terminal')) + '</dt><dd>' + esc(String(term)) + '</dd></div>' +
    '</dl><p class="wz-loc__note">' + esc(note) + '</p>';
  openPanel('flightDetail');
}
document.addEventListener('click', e => {
  const how = e.target.closest('[data-flights-how]');
  if (how) { toast(t('flights.how')); return; }
  const wloc = e.target.closest('[data-wz-loc]');
  if (wloc) { openWisataLocation(wloc.dataset.wzLoc); return; }
  const rem = e.target.closest('[data-wz-remove]');
  if (rem) { toggleSavedPlace(rem.dataset.wzRemove); }
});
const _wzLocClose = $('#wzLocClose');
if (_wzLocClose) _wzLocClose.addEventListener('click', () => closePanel('wzLoc'));
const _wzLocBackdrop = $('#wzLocBackdrop');
if (_wzLocBackdrop) _wzLocBackdrop.addEventListener('click', () => closePanel('wzLoc'));
/* ============================================================
   PAPAN KEBERANGKATAN ASEAN (dibuat di NAVORA, khusus ASEAN)
   + REKOMENDASI HOTEL — link pesan diatur admin,
   sesudah diubah admin pengguna tinggal klik.
   ============================================================ */
const HOTELS_KEY = 'navora:hotel-links';
const HOTELS_DEFAULT = { url: '', label: '' };
let depSel = { airport: 'CGK', query: '' };
let hotelSel = { country: '', query: '' };
function flySelAirport() {
  const list = window.ASEAN_AIRPORTS || [];
  return list.find(a => a.code === depSel.airport) || list[0] || null;
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z ^= z + Math.imul(z ^ z >>> 7, 61 | z); return ((z ^ z >>> 14) >>> 0) / 4294967296; }; }
const FLY_AIRLINES = [
  ['GA', 'Garuda Indonesia'], ['ID', 'Batik Air'], ['JT', 'Lion Air'], ['QG', 'Citilink'], ['IU', 'Super Air Jet'],
  ['SQ', 'Singapore Airlines'], ['TR', 'Scoot'], ['3K', 'Jetstar Asia'], ['MH', 'Malaysia Airlines'], ['AK', 'AirAsia'],
  ['OD', 'Batik Air Malaysia'], ['TG', 'Thai Airways'], ['FD', 'Thai AirAsia'], ['VN', 'Vietnam Airlines'],
  ['VJ', 'VietJet Air'], ['PR', 'Philippine Airlines'], ['5J', 'Cebu Pacific'], ['BR', 'EVA Air'], ['CX', 'Cathay Pacific'], ['EK', 'Emirates']
];
let depLive = { code: '', at: 0, rows: null, busy: false, failed: false, provider: '' };
function aeroStatus(raw) {
  const s = String(raw || '').toLowerCase();
  if (s.includes('cancel')) return 'cancelled';
  if (s.includes('delay')) return 'delayed';
  if (s.includes('board')) return 'boarding';
  if (s.includes('depart') || s.includes('arriv') || s.includes('expect')) return 'departed';
  return 'scheduled';
}
function parseAeroBox(d, ap) {
  const list = Array.isArray(d && d.departures) ? d.departures : [];
  const today = nowAt(ap.tz);
  const todayKey = today.getUTCFullYear() * 10000 + (today.getUTCMonth() + 1) * 100 + today.getUTCDate();
  const rows = [];
  list.forEach(x => {
    if (!x) return;
    const dep = x.departure || {};
    const arr = x.arrival || {};
    const local = dep.scheduledTimeLocal || dep.scheduledTimeUtc || {};
    const date = String(local.date || '').slice(0, 10);
    const time = String(local.time || '').slice(0, 5);
    if (!date || !time) return;
    const ymd = date.split('-').map(Number);
    if (ymd.length === 3 && ymd[0] * 10000 + ymd[1] * 100 + ymd[2] !== todayKey) return;
    const hm = time.split(':').map(Number);
    if (!Number.isFinite(hm[0]) || !Number.isFinite(hm[1])) return;
    const destAp = arr.airport || {};
    rows.push({
      time: hm[0] * 60 + hm[1],
      code: String(x.number || '—').replace(/\s+/g, '-'),
      airline: String((x.airline && x.airline.name) || ''),
      destCode: String(destAp.iata || '—'),
      destCity: String(destAp.municipalityName || destAp.name || '—'),
      status: aeroStatus(x.status)
    });
  });
  rows.sort((a, b) => a.time - b.time);
  return rows;
}
function parsePlanedata(d, ap) {
  const off = Math.round((ap.tz || 0) * 3600);
  const today = nowAt(ap.tz);
  const todayKey = today.getUTCFullYear() * 10000 + (today.getUTCMonth() + 1) * 100 + today.getUTCDate();
  const list = Array.isArray(d && d.departures) ? d.departures : [];
  const rows = [];
  list.forEach(x => {
    if (!x || !x.takeoff_at) return;
    const dt = new Date((Number(x.takeoff_at) + off) * 1000);
    if (isNaN(dt.getTime())) return;
    const dest = x.destination || {};
    const dk = dt.getUTCFullYear() * 10000 + (dt.getUTCMonth() + 1) * 100 + dt.getUTCDate();
    if (dk !== todayKey) return;
    rows.push({
      time: dt.getUTCHours() * 60 + dt.getUTCMinutes(),
      code: String(x.flight || x.callsign || '—'),
      airline: String(x.airline || ''),
      destCode: String(dest.iata || dest.code || '—'),
      destCity: String(dest.city || dest.name || '—'),
      status: 'departed'
    });
  });
  rows.sort((a, b) => b.time - a.time);
  return rows;
}
function fetchLiveDepartures(ap, force) {
  if (!ap || typeof fetch !== 'function') return;
  const now = Date.now();
  if (!force && depLive.code === ap.code && (depLive.busy || (depLive.rows && now - depLive.at < 90000))) return;
  if (force && depLive.busy && depLive.code === ap.code) return;
  const keep = depLive.code === ap.code && !force;
  const cfg = window.NAVORA_CONFIG || {};
  const rapidKey = String(cfg.AERODATABOX_KEY || '').trim();
  const provider = rapidKey ? 'aerodatabox' : 'planedata';
  depLive = {
    code: ap.code, at: keep ? depLive.at : 0, rows: keep ? depLive.rows : null,
    busy: true, failed: false, provider: keep && depLive.provider ? depLive.provider : provider
  };
  const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch {} }, 12000) : null;
  let url;
  const opts = {};
  if (rapidKey) {
    // AeroDataBox via RapidAPI: jadwal keberangkatan 24 jam ke depan, waktu lokal bandara.
    url = 'https://aerodatabox.p.rapidapi.com/flights/airports/iata/' + encodeURIComponent(ap.code) +
      '?offsetMinutes=0&durationMinutes=1440&direction=Departure&withCancelled=true&withCodeshared=false&withCargo=false&withDiversion=false&withPrivate=false&withLeg=false';
    opts.headers = { 'X-RapidAPI-Key': rapidKey, 'X-RapidAPI-Host': 'aerodatabox.p.rapidapi.com' };
  } else {
    url = 'https://planedata.io/api/airports/' + encodeURIComponent(ap.code) + '/board';
  }
  if (ctrl) opts.signal = ctrl.signal;
  fetch(url, opts)
    .then(r => r.ok ? r.json() : Promise.reject(new Error('http ' + r.status)))
    .then(d => {
      if (timer) clearTimeout(timer);
      const rows = rapidKey ? parseAeroBox(d, ap) : parsePlanedata(d, ap);
      depLive = { code: ap.code, at: Date.now(), rows: rows, busy: false, failed: false, provider: provider };
      renderDepartures();
    })
    .catch(() => {
      if (timer) clearTimeout(timer);
      depLive = { code: ap.code, at: Date.now(), rows: [], busy: false, failed: true, provider: provider };
      renderDepartures();
    });
}
function buildDepartures(airport) {
  const rand = mulberry32(hashStr(airport.code) ^ (Date.now() / 86400000 | 0));
  const rows = [];
  const nowLocal = nowAt(airport.tz);
  for (let m = airport.min; m <= airport.max; m += 45 + Math.floor(rand() * 90)) {
    const pair = FLY_AIRLINES[Math.floor(rand() * FLY_AIRLINES.length)];
    const num = 100 + Math.floor(rand() * 880);
    const dest = window.ASEAN_AIRPORTS[Math.floor(rand() * window.ASEAN_AIRPORTS.length)];
    const status = rand() < 0.06 ? 'cancelled' : (rand() < 0.14 ? 'delayed' : (m + 35 >= nowLocal.getHours() * 60 + nowLocal.getMinutes() ? (m <= nowLocal.getHours() * 60 + nowLocal.getMinutes() + 50 ? 'boarding' : 'scheduled') : (rand() < 0.72 ? 'departed' : 'scheduled')));
    rows.push({ time: m, code: pair[0] + '-' + num, airline: pair[1], destCode: dest.code, destCity: dest.city, status });
  }
  return rows;
}
function fillAirportSelect(sel) {
  const list = window.ASEAN_AIRPORTS || [];
  const byCountry = {};
  list.forEach(a => { (byCountry[a.country] = byCountry[a.country] || []).push(a); });
  let html = '';
  Object.keys(COUNTRIES).forEach(k => {
    const arr = byCountry[k]; if (!arr || !arr.length) return;
    const c = COUNTRIES[k];
    html += '<optgroup label="' + esc(c.flag + ' ' + cname(c)) + '">';
    arr.forEach(a => { html += '<option value="' + esc(a.code) + '"' + (a.code === depSel.airport ? ' selected' : '') + '>' + esc(a.code + ' — ' + a.city) + '</option>'; });
    html += '</optgroup>';
  });
  sel.innerHTML = html;
}
function renderDepartures() {
  const box = $('#flightCard'); if (!box) return;
  const sel = box.querySelector('[data-dep-airport]');
  const search = box.querySelector('[data-dep-search]');
  const body = box.querySelector('[data-dep-body]');
  const empty = box.querySelector('[data-dep-empty]');
  const updated = box.querySelector('[data-dep-updated]');
  const sourceEl = box.querySelector('[data-dep-source]');
  if (!sel || !body) return;
  if (!sel.options.length) fillAirportSelect(sel);
  const ap = flySelAirport(); if (!ap) return;
  sel.value = ap.code;
  depSel.airport = ap.code;
  if (search) search.placeholder = t('flights.searchPh');
  const fresh = depLive.code === ap.code;
  if (!fresh || (!depLive.busy && !(depLive.rows && Date.now() - depLive.at < 90000))) fetchLiveDepartures(ap, false);
  const liveRows = fresh && Array.isArray(depLive.rows) ? depLive.rows : [];
  const isLive = liveRows.length > 0;
  const all = isLive ? liveRows : buildDepartures(ap);
  const q = (depSel.query || '').trim().toLowerCase();
  const rows = all.filter(r => !q || (r.code + ' ' + r.airline + ' ' + r.destCity + ' ' + r.destCode).toLowerCase().includes(q));
  if (updated) updated.textContent = ap.code + ' · ' + ap.name + ' — ' + t('flights.depToday') + ' · ' + t('flights.updated') + ' ' + hhmm(new Date());
  if (sourceEl) {
    const loading = depLive.code === ap.code && depLive.busy && !depLive.rows;
    const prov = (depLive.provider === 'aerodatabox' ? 'AeroDataBox (RapidAPI)' : 'planedata.io');
    sourceEl.textContent = isLive ? fill(t('flights.liveNote'), { p: prov }) : (loading ? t('flights.loading') : t('flights.genNote'));
    sourceEl.dataset.depLive = isLive ? '1' : '0';
  }
  if (empty) { empty.hidden = rows.length > 0; empty.textContent = t('flights.noFlights'); }
  body.innerHTML = rows.map(r => {
    const st = t('flights.st.' + r.status);
    return '<tr data-flight-row="' + esc(r.code) + '" tabindex="0" role="button"><td>' + pad(Math.floor(r.time / 60)) + ':' + pad(r.time % 60) + '</td><td><b>' + esc(r.code) + '</b><small class="dep-al">' + esc(r.airline) + '</small></td><td>' + esc(r.destCity) + ' <small class="dep-al">(' + esc(r.destCode) + ')</small></td><td><span class="dep-st dep-st--' + esc(r.status) + '">' + esc(st) + '</span></td></tr>';
  }).join('');
}
function fillHotelCountrySelect(sel) {
  let html = '<option value="">' + esc(t('hotels.allCountries')) + '</option>';
  Object.keys(COUNTRIES).forEach(k => {
    const c = COUNTRIES[k];
    html += '<option value="' + esc(k) + '"' + (hotelSel.country === k ? ' selected' : '') + '>' + esc(c.flag + ' ' + cname(c)) + '</option>';
  });
  sel.innerHTML = html;
}
function hotelLinkConfig() {
  const cfg = loadJSON(HOTELS_KEY, null);
  return { cfg: { url: '', label: (cfg && cfg.label) || '' }, custom: false };
}
/* Info hotel: hanya admin yang boleh mengubah atau menambah.
   Perubahan admin disimpan di localStorage, data bawaan tidak diubah. */
const HOTELS_CUSTOM_KEY = 'navora:hotels-custom';
let hotelEditId = null;
function hotelStore() {
  const s = loadJSON(HOTELS_CUSTOM_KEY, null) || {};
  return {
    edits: (s.edits && typeof s.edits === 'object') ? s.edits : {},
    added: Array.isArray(s.added) ? s.added : [],
    removed: Array.isArray(s.removed) ? s.removed : []
  };
}
function syncedHotels() {
  const s = window.NAVORA_SYNC;
  return (s && Array.isArray(s.hotels)) ? s.hotels : [];
}
function allHotels() {
  const st = hotelStore();
  const gone = new Set(st.removed);
  const out = [];
  const seen = new Set();
  const push = h => {
    if (!h || !h.id || gone.has(h.id) || seen.has(h.id)) return;
    seen.add(h.id);
    const e = st.edits[h.id];
    out.push(e ? Object.assign({}, h, e) : h);
  };
  (window.HOTELS || []).forEach(push);
  // Hotel hasil sinkronisasi OpenStreetMap Overpass API (lihat sync_navora.py).
  syncedHotels().forEach(push);
  st.added.forEach(push);
  return out;
}
function cleanHotelAddr(s) {
  return String(s || '').replace(/\s+/g, ' ').replace(/[\s.,;]+$/, '').trim();
}
function hotelAddr(h) {
  const own = cleanHotelAddr(h.addr);
  if (own) return own;
  const m = String(h.desc || '').match(/Alamat:\s*(.+)$/i);
  if (m) return cleanHotelAddr(m[1]);
  return cleanHotelAddr(h.city);
}
function hotelDesc(h) {
  return String(h.desc || '').replace(/\s*Alamat:\s*.+$/i, '').trim();
}
function hotelCoord(h) {
  if (typeof h.lat !== 'number' || typeof h.lng !== 'number' || !isFinite(h.lat) || !isFinite(h.lng)) return '';
  return h.lat.toFixed(5) + ', ' + h.lng.toFixed(5);
}
function hotelCardHtml(h) {
  const c = COUNTRIES[h.country] || {};
  const { cfg } = hotelLinkConfig();
  const pid = 'hotel:' + h.id;
  const photo = photoFrameHtml(pid, h.name, 'place');
  const osmTag = h.src === 'osm' ? ' <span class="hotel-src">OpenStreetMap</span>' : '';
  const addr = hotelAddr(h);
  const countryName = cname(c) || h.country;
  const hasCountry = !!countryName && addr.toLowerCase().includes(countryName.toLowerCase());
  const fullLoc = addr ? (hasCountry || !countryName ? addr : addr + ', ' + countryName) : countryName;
  const coord = hotelCoord(h);
  const desc = hotelDesc(h);
  return '<article class="wz-card hotel-card">' + photo +
    '<div class="wz-card__body"><div class="hotel-card__top"><h4>' + esc(h.name) + '</h4><span class="hotel-tier film-tier--' + esc(h.tier) + '">' + esc(t('hotels.tier.' + h.tier)) + '</span></div>' +
    '<p class="wz-card__city">' + esc((c.flag || '') + ' ' + countryName + ' · ' + h.city) + osmTag + '</p>' +
    (fullLoc ? '<p class="wz-card__loc"><b>' + esc(t('hotels.location')) + ':</b> ' + esc(fullLoc) + (coord ? '<small class="wz-card__coord">' + esc(coord) + '</small>' : '') + '</p>' : '') +
    (desc ? '<p class="wz-card__desc">' + esc(desc) + '</p>' : '') +
    '<p class="wz-card__fact"><b>' + esc(t('hotels.amenities')) + ':</b> ' + esc(h.amen) + '</p>' +
    '<button type="button" class="btn btn--teal wz-save" style="display:flex" data-hotel-chat="' + esc(h.id) + '">' + esc(t('hotels.book')) + '</button></div></article>';
}
function renderHotels() {
  const box = $('#hotelCard'); if (!box) return;
  const sel = box.querySelector('[data-hotel-country]');
  const grid = box.querySelector('[data-hotel-grid]');
  const empty = box.querySelector('[data-hotel-empty]');
  const count = box.querySelector('[data-hotel-count]');
  const search = box.querySelector('[data-hotel-search]');
  if (!sel || !grid) return;
  if (!sel.options.length || sel.querySelector('option').dataset.stale !== (state.lang || '')) { fillHotelCountrySelect(sel); sel.querySelector('option').dataset.stale = state.lang || ''; }
  sel.value = hotelSel.country || '';
  if (search) search.placeholder = t('hotels.searchPh');
  const q = (hotelSel.query || '').trim().toLowerCase();
  const list = allHotels().filter(h => {
    if (hotelSel.country && h.country !== hotelSel.country) return false;
    if (!q) return true;
    const c = COUNTRIES[h.country];
    return (h.name + ' ' + h.city + ' ' + h.country + ' ' + (c ? cname(c) : '') + ' ' + hotelAddr(h)).toLowerCase().includes(q);
  });
  if (count) count.textContent = list.length + ' ' + t('hotels.count');
  if (empty) { empty.hidden = list.length > 0; empty.textContent = t('hotels.noResults'); }
  const note = box.querySelector('#hotelSyncNote');
  if (note) note.textContent = t('hotels.syncNote');
  grid.innerHTML = list.map(hotelCardHtml).join('');
}
document.addEventListener('input', e => {
  if (e.target.matches('[data-dep-search]')) { depSel.query = e.target.value; renderDepartures(); }
  if (e.target.matches('[data-hotel-search]')) { hotelSel.query = e.target.value; renderHotels(); }
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-dep-airport]')) { depSel.airport = e.target.value; renderDepartures(); }
  if (e.target.matches('[data-hotel-country]')) { hotelSel.country = e.target.value; renderHotels(); }
});


/* ===== Chat hotel di dalam NAVORA (pengganti link pesan luar) ===== */
const HOTEL_CHAT_KEY = 'navora:hotel-chats';
function hotelChatsAll() {
  const c = loadJSON(HOTEL_CHAT_KEY, {});
  return (c && typeof c === 'object' && !Array.isArray(c)) ? c : {};
}
function hotelChatOf(hotelId) {
  const all = hotelChatsAll();
  return Array.isArray(all[hotelId]) ? all[hotelId] : [];
}
function hotelChatSave(hotelId, msgs) {
  const all = hotelChatsAll(); all[hotelId] = msgs;
  try { saveJSON(HOTEL_CHAT_KEY, all); } catch {}
}
let hotelChatCurrent = null;
function openHotelChat(hotelId) {
  const h = allHotels().find(x => x.id === hotelId);
  if (!h) return;
  hotelChatCurrent = h;
  const title = $('#hotelChatTitle');
  if (title) title.textContent = t('hotels.chatTitle') + ' — ' + h.name;
  const sub = $('#hotelChatSub');
  if (sub) sub.textContent = t('hotels.chatSub');
  renderHotelChat();
  openPanel('hotelChat');
}
function renderHotelChat() {
  const box = $('#hotelChatBody'); if (!box || !hotelChatCurrent) return;
  const msgs = hotelChatOf(hotelChatCurrent.id);
  const inp = $('#hotelChatInput');
  if (inp) inp.placeholder = t('hotels.chatPh');
  if (!msgs.length) {
    box.innerHTML = '<p class="flight-empty" style="text-align:center;padding:18px 8px">' + esc(t('hotels.chatEmpty')) + '</p>';
    return;
  }
  box.innerHTML = msgs.map(m => {
    const mine = m.from === 'user';
    return '<div class="hchat-row ' + (mine ? 'is-mine' : 'is-admin') + '">' +
      '<span class="hchat-who">' + esc(mine ? t('hotels.chatYou') : t('hotels.chatAdmin')) + '</span>' +
      '<p class="hchat-bubble">' + esc(m.text) + '</p>' +
      '<small class="hchat-time">' + esc(m.at || '') + '</small></div>';
  }).join('');
  box.scrollTop = box.scrollHeight;
}
function sendHotelChat() {
  const inp = $('#hotelChatInput'); if (!inp || !hotelChatCurrent) return;
  const text = inp.value.trim(); if (!text) return;
  const h = hotelChatCurrent;
  const u = currentUser();
  const msgs = hotelChatOf(h.id);
  msgs.push({ from: 'user', text, at: new Date().toLocaleString(state.lang === 'en' ? 'en-GB' : 'id-ID'), by: u ? (u.name || u.email || '') : '' });
  hotelChatSave(h.id, msgs);
  inp.value = '';
  renderHotelChat();
  if (typeof renderAdminHotelChats === 'function') renderAdminHotelChats();
  toast(t('hotels.chatGot'));
  setTimeout(() => {
    const cur = hotelChatOf(h.id);
    cur.push({ from: 'admin', text: fill(t('hotels.chatReply'), { h: h.name }), at: new Date().toLocaleString(state.lang === 'en' ? 'en-GB' : 'id-ID') });
    hotelChatSave(h.id, cur);
    if (hotelChatCurrent && hotelChatCurrent.id === h.id) renderHotelChat();
  }, 1400);
}
document.addEventListener('click', e => {
  const chatBtn = e.target.closest('[data-hotel-chat]');
  if (chatBtn) {
    const h = allHotels().find(x => x.id === chatBtn.dataset.hotelChat);
    const wa = h && String(h.wa || '').replace(/[^0-9]/g, '');
    if (wa) {
      const msg = encodeURIComponent('Halo admin ' + (h ? h.name : '') + ', saya ingin bertanya tentang kamar, harga, dan ketersediaan.');
      window.open('https://wa.me/' + wa + '?text=' + msg, '_blank');
      return;
    }
    openHotelChat(chatBtn.dataset.hotelChat);
    return;
  }
  const frow = e.target.closest('[data-flight-row]');
  if (frow) {
    const ap = flySelAirport(); if (!ap) return;
    const rows = (depLive.code === ap.code && Array.isArray(depLive.rows) && depLive.rows.length) ? depLive.rows : buildDepartures(ap);
    const r = rows.find(x => x.code === frow.dataset.flightRow);
    if (r) openFlightDetail(r, ap);
  }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const frow = e.target.closest && e.target.closest('[data-flight-row]');
  if (frow) { frow.click(); }
});
const _hchatSend = $('#hotelChatSend');
if (_hchatSend) _hchatSend.addEventListener('click', sendHotelChat);
const _hchatInput = $('#hotelChatInput');
if (_hchatInput) _hchatInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sendHotelChat(); } });
const _hchatClose = $('#hotelChatClose');
if (_hchatClose) _hchatClose.addEventListener('click', () => closePanel('hotelChat'));
const _hchatBack = $('#hotelChatBackdrop');
if (_hchatBack) _hchatBack.addEventListener('click', () => closePanel('hotelChat'));
const _fdClose = $('#flightDetailClose');
if (_fdClose) _fdClose.addEventListener('click', () => closePanel('flightDetail'));
const _fdBack = $('#flightDetailBackdrop');
if (_fdBack) _fdBack.addEventListener('click', () => closePanel('flightDetail'));

/* ----- Kotak masuk chat hotel untuk admin NAVORA ----- */
function renderAdminHotelChats() {
  const box = $('#aHotelChatList'); if (!box) return;
  const all = hotelChatsAll();
  const ids = Object.keys(all).filter(id => Array.isArray(all[id]) && all[id].length);
  if (!ids.length) { box.innerHTML = '<p class="adm-empty">' + esc(t('hotels.chatNone')) + '</p>'; return; }
  box.innerHTML = ids.map(id => {
    const h = allHotels().find(x => x.id === id);
    const name = h ? h.name : id;
    const msgs = all[id];
    const last = msgs[msgs.length - 1];
    const done = last && last.from === 'admin' && last.done;
    return '<article class="adm-item hchat-admin">' +
      '<div class="adm-item__txt"><b>' + esc(name) + '</b>' +
      '<small>' + esc(msgs.length + ' pesan') + '</small>' +
      '<p>' + esc((last && last.text || '').slice(0, 120)) + '</p></div>' +
      '<div class="adm-item__acts">' +
      '<button type="button" class="adm-edit" data-hchat-open="' + esc(id) + '">Buka chat</button>' +
      '<button type="button" class="adm-del" data-hchat-done="' + esc(id) + '">' + esc(done ? t('hotels.chatDone') : t('hotels.chatMark')) + '</button>' +
      '</div></article>';
  }).join('');
}
document.addEventListener('click', e => {
  const openB = e.target.closest('[data-hchat-open]');
  if (openB) { openHotelChat(openB.dataset.hchatOpen); return; }
  const doneB = e.target.closest('[data-hchat-done]');
  if (doneB) {
    const id = doneB.dataset.hchatDone;
    const msgs = hotelChatOf(id);
    const last = msgs[msgs.length - 1];
    if (last) { last.done = true; hotelChatSave(id, msgs); }
    renderAdminHotelChats();
  }
  const admReply = e.target.closest('[data-hchat-reply-send]');
  if (admReply) {
    const inp = $('#hotelChatInput');
    if (inp && inp.value.trim() && hotelChatCurrent) {
      const msgs = hotelChatOf(hotelChatCurrent.id);
      msgs.push({ from: 'admin', text: inp.value.trim(), at: new Date().toLocaleString(state.lang === 'en' ? 'en-GB' : 'id-ID') });
      hotelChatSave(hotelChatCurrent.id, msgs);
      inp.value = '';
      renderHotelChat();
      renderAdminHotelChats();
    }
  }
});

/* ============================================================
   PANEL ADMIN — link hotel, info hotel, link penerbangan,
   dan foto tempat wisata/hotel. Semua pengaturan hanya ada di sini.
   ============================================================ */
let admHotelEditId = null;
const admHotelMsg = (text, ok) => admSetMsg('#aHotelLinkMsg', text, ok);
const admFlightMsg = (text, ok) => admSetMsg('#aFlightMsg', text, ok);
const admFotoMsg = (text, ok) => admSetMsg('#aFotoMsg', text, ok);

function admCountryOptions() {
  return Object.keys(COUNTRIES).map(k => '<option value="' + esc(k) + '">' + esc((COUNTRIES[k].flag || '') + ' ' + cname(COUNTRIES[k])) + '</option>').join('');
}
function admTierOptions() {
  return ['mewah', 'sedang', 'hemat'].map(k => '<option value="' + k + '">' + esc(t('hotels.tier.' + k)) + '</option>').join('');
}
function admRenderHotelLink() {
  const u = $('#aHotelUrl'), l = $('#aHotelLabel');
  if (u) u.value = '';
  if (l) l.value = '';
}
function admRenderHotelList() {
  const box = $('#aHotelList'); if (!box) return;
  const q = (($('#aHotelSearch') && $('#aHotelSearch').value) || '').trim().toLowerCase();
  const list = allHotels().filter(h => {
    if (!q) return true;
    const c = COUNTRIES[h.country];
    return (h.name + ' ' + h.city + ' ' + h.country + ' ' + (c ? cname(c) : '')).toLowerCase().includes(q);
  });
  const cnt = $('#aHotelCount');
  if (cnt) cnt.textContent = list.length + ' ' + t('hotels.count');
  if (!list.length) { box.innerHTML = '<p class="adm-empty">' + esc(t('hotels.noResults')) + '</p>'; return; }
  box.innerHTML = list.map(h => {
    const c = COUNTRIES[h.country] || {};
    const src = photoOf('hotel:' + h.id);
    return '<article class="adm-item adm-hotel">' +
      (src ? '<img src="' + esc(src) + '" alt="">' : '<span class="adm-thumb-empty">' + esc(c.flag || '🏨') + '</span>') +
      '<div class="adm-item__txt"><b>' + esc(h.name) + '</b><small>' + esc((c.flag || '') + ' ' + (cname(c) || h.country) + ' · ' + h.city + ' · ' + t('hotels.tier.' + h.tier)) + '</small>' +
      (h.desc ? '<p>' + esc(h.desc) + '</p>' : '') + '</div>' +
      '<div class="adm-item__acts">' +
      '<button type="button" class="adm-edit" data-ah-edit="' + esc(h.id) + '">Edit</button>' +
      '<button type="button" class="adm-del" data-ah-del="' + esc(h.id) + '">Hapus</button>' +
      '</div></article>';
  }).join('');
}
function admOpenHotelForm(h) {
  const form = $('#aHotelForm'); if (!form) return;
  admHotelEditId = h ? h.id : null;
  form.hidden = false;
  const ttl = $('#aHotelFormTitle'); if (ttl) ttl.textContent = h ? 'Edit Info Hotel' : 'Tambah Hotel Baru';
  $('#aHotelCountry').innerHTML = admCountryOptions();
  $('#aHotelTier').innerHTML = admTierOptions();
  $('#aHotelName').value = h ? (h.name || '') : '';
  $('#aHotelCity').value = h ? (h.city || '') : '';
  $('#aHotelCountry').value = h ? h.country : (hotelSel.country || 'indonesia');
  $('#aHotelTier').value = h && ['mewah', 'sedang', 'hemat'].includes(h.tier) ? h.tier : 'sedang';
  $('#aHotelDesc').value = h ? (h.desc || '') : '';
  const addrInp = $('#aHotelAddr'); if (addrInp) addrInp.value = h ? (hotelAddr(h) || '') : '';
  $('#aHotelAmen').value = h ? (h.amen || '') : '';
  $('#aHotelWa').value = h ? (h.wa || '') : '';
  try { form.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch {}
  const inp = $('#aHotelName'); if (inp) inp.focus();
}
function admRenderFlightLink() {
  const u = $('#aFlightUrl'), l = $('#aFlightLabel');
  if (u) u.value = '';
  if (l) l.value = '';
}

/* ----- Foto: hanya admin, di panel admin ----- */
let admFoto = { kind: 'wisata', country: 'indonesia', item: '' };
function admFotoFill() {
  const kindSel = $('#aFotoKind'), cSel = $('#aFotoCountry'), iSel = $('#aFotoItem');
  if (!kindSel || !cSel || !iSel) return;
  admFoto.kind = kindSel.value;
  cSel.innerHTML = admCountryOptions();
  if (!COUNTRIES[admFoto.country]) admFoto.country = 'indonesia';
  cSel.value = admFoto.country;
  let items = [];
  if (admFoto.kind === 'hotel') {
    items = allHotels().filter(h => h.country === admFoto.country).map(h => ({ id: 'hotel:' + h.id, name: h.name }));
  } else if (admFoto.kind === 'wisata') {
    items = ((window.WISATA || {})[admFoto.country] || []).map(w => ({ id: 'wz:' + w.id, name: w.name }));
  } else {
    items = [{ id: 'country:' + admFoto.country, name: 'Foto negara ' + cname(COUNTRIES[admFoto.country]) }];
  }
  if (!items.some(x => x.id === admFoto.item)) admFoto.item = items.length ? items[0].id : '';
  iSel.innerHTML = items.length ? items.map(x => '<option value="' + esc(x.id) + '">' + esc(x.name) + '</option>').join('') : '<option value="">— belum ada data —</option>';
  if (admFoto.item) iSel.value = admFoto.item;
  admRenderFotoPreview();
}
function admRenderFotoPreview() {
  const box = $('#aFotoPreview'); if (!box) return;
  const id = admFoto.item;
  if (!id) { box.innerHTML = '<p class="adm-empty">Pilih item dulu.</p>'; return; }
  const kind = id.startsWith('country:') ? 'country' : 'place';
  box.innerHTML = photoFrameHtml(id, '', kind);
}
function admRenderPhotos() {
  if (!$('#aFotoKind')) return;
  $('#aFotoKind').value = admFoto.kind;
  admFotoFill();
}

/* ----- Event panel admin: link + info hotel ----- */
const _aHotelLinkForm = $('#aHotelLinkForm');
if (_aHotelLinkForm) _aHotelLinkForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!isLocalAdmin()) return admHotelMsg(t('flights.adminOnly'));
  const url = $('#aHotelUrl').value.trim();
  const label = $('#aHotelLabel').value.trim();
  if (!/^https?:\/\//i.test(url)) return admHotelMsg(t('flights.errUrl'));
  saveJSON(HOTELS_KEY, { url, label });
  renderHotels();
  admRenderHotelLink();
  admHotelMsg(t('hotels.saved'), true);
});
const _aHotelLinkClear = $('#aHotelLinkClear');
if (_aHotelLinkClear) _aHotelLinkClear.addEventListener('click', () => {
  if (!isLocalAdmin()) return admHotelMsg(t('flights.adminOnly'));
  saveJSON(HOTELS_KEY, null);
  renderHotels();
  admRenderHotelLink();
  admHotelMsg(t('hotels.cleared'), true);
});
const _aHotelAdd = $('#aHotelAdd');
if (_aHotelAdd) _aHotelAdd.addEventListener('click', () => {
  if (!isLocalAdmin()) { toast(t('hotels.adminOnly')); return; }
  admOpenHotelForm(null);
});
const _aHotelCancel = $('#aHotelCancel');
if (_aHotelCancel) _aHotelCancel.addEventListener('click', () => {
  const f = $('#aHotelForm'); if (f) f.hidden = true;
  admHotelEditId = null;
});
const _aHotelSearch = $('#aHotelSearch');
if (_aHotelSearch) _aHotelSearch.addEventListener('input', admRenderHotelList);
const _aHotelList = $('#aHotelList');
if (_aHotelList) _aHotelList.addEventListener('click', e => {
  if (!isLocalAdmin()) { toast(t('hotels.adminOnly')); return; }
  const ed = e.target.closest('[data-ah-edit]');
  if (ed) {
    const h = allHotels().find(x => x.id === ed.dataset.ahEdit);
    if (h) admOpenHotelForm(h);
    return;
  }
  const del = e.target.closest('[data-ah-del]');
  if (del) {
    const id = del.dataset.ahDel;
    const st = hotelStore();
    if (st.added.some(x => x.id === id)) st.added = st.added.filter(x => x.id !== id);
    else if (!st.removed.includes(id)) st.removed.push(id);
    delete st.edits[id];
    saveJSON(HOTELS_CUSTOM_KEY, st);
    if (admHotelEditId === id) { admHotelEditId = null; const f = $('#aHotelForm'); if (f) f.hidden = true; }
    admRenderHotelList();
    renderHotels();
    if (admFoto.kind === 'hotel') admRenderPhotos();
    toast(t('hotels.infoDeleted'));
  }
});
const _aHotelForm = $('#aHotelForm');
if (_aHotelForm) _aHotelForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!isLocalAdmin()) return;
  const name = $('#aHotelName').value.trim();
  if (!name) { toast(t('hotels.errName')); return; }
  const data = {
    name: name,
    city: $('#aHotelCity').value.trim(),
    country: $('#aHotelCountry').value || 'indonesia',
    tier: ['mewah', 'sedang', 'hemat'].includes($('#aHotelTier').value) ? $('#aHotelTier').value : 'sedang',
    desc: $('#aHotelDesc').value.trim(),
    addr: $('#aHotelAddr') ? $('#aHotelAddr').value.trim() : '',
    amen: $('#aHotelAmen').value.trim(),
    wa: $('#aHotelWa').value.trim()
  };
  const st = hotelStore();
  if (admHotelEditId) {
    const builtin = (window.HOTELS || []).some(x => x.id === admHotelEditId);
    if (builtin) st.edits[admHotelEditId] = data;
    else {
      const i = st.added.findIndex(x => x.id === admHotelEditId);
      if (i >= 0) st.added[i] = Object.assign({}, st.added[i], data);
      else st.edits[admHotelEditId] = data;
    }
  } else {
    st.added.push(Object.assign({ id: 'hx-' + Date.now().toString(36) }, data));
  }
  saveJSON(HOTELS_CUSTOM_KEY, st);
  _aHotelForm.hidden = true;
  admHotelEditId = null;
  admRenderHotelList();
  renderHotels();
  if (admFoto.kind === 'hotel') admRenderPhotos();
  toast(t('hotels.infoSaved'));
});

/* ----- Event panel admin: link penerbangan ----- */
const _aFlightForm = $('#aFlightForm');
if (_aFlightForm) _aFlightForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!isLocalAdmin()) return admFlightMsg(t('flights.adminOnly'));
  const url = $('#aFlightUrl').value.trim();
  const label = $('#aFlightLabel').value.trim();
  if (!/^https?:\/\//i.test(url)) return admFlightMsg(t('flights.errUrl'));
  saveJSON(FLY_KEY, { url, label });
  renderFlightCard();
  admFlightMsg(t('flights.saved'), true);
});
const _aFlightClear = $('#aFlightClear');
if (_aFlightClear) _aFlightClear.addEventListener('click', () => {
  if (!isLocalAdmin()) return admFlightMsg(t('flights.adminOnly'));
  saveJSON(FLY_KEY, null);
  renderFlightCard();
  admFlightMsg(t('flights.cleared'), true);
});

/* ----- Event panel admin: foto wisata & hotel ----- */
const _aFotoKind = $('#aFotoKind');
if (_aFotoKind) _aFotoKind.addEventListener('change', () => {
  admFoto.kind = _aFotoKind.value;
  admFoto.item = '';
  admFotoMsg('');
  admFotoFill();
});
const _aFotoCountry = $('#aFotoCountry');
if (_aFotoCountry) _aFotoCountry.addEventListener('change', () => {
  admFoto.country = _aFotoCountry.value;
  admFoto.item = '';
  admFotoMsg('');
  admFotoFill();
});
const _aFotoItem = $('#aFotoItem');
if (_aFotoItem) _aFotoItem.addEventListener('change', () => {
  admFoto.item = _aFotoItem.value;
  admFotoMsg('');
  admRenderFotoPreview();
});
const _aFotoPick = $('#aFotoPick');
const _aFotoFile = $('#aFotoFile');
if (_aFotoPick && _aFotoFile) {
  _aFotoPick.addEventListener('click', () => {
    if (!isLocalAdmin()) { admFotoMsg(t('flights.adminOnly')); return; }
    if (!admFoto.item) { admFotoMsg('Pilih item dulu.'); return; }
    _aFotoFile.click();
  });
  _aFotoFile.addEventListener('change', () => {
    const f = _aFotoFile.files && _aFotoFile.files[0];
    _aFotoFile.value = '';
    if (!f || !admFoto.item) return;
    if (!isLocalAdmin()) { admFotoMsg(t('flights.adminOnly')); return; }
    admFotoMsg('Memproses foto...');
    readImageScaled(f, data => {
      const ok = savePhoto(admFoto.item, data);
      admFotoMsg(ok ? t('wz.photoSaved') : t('wz.photoErr'), ok);
      admRenderFotoPreview();
    });
  });
}
const _aFotoRemove = $('#aFotoRemove');
if (_aFotoRemove) _aFotoRemove.addEventListener('click', () => {
  if (!isLocalAdmin()) { admFotoMsg(t('flights.adminOnly')); return; }
  if (!admFoto.item) { admFotoMsg('Pilih item dulu.'); return; }
  removePhoto(admFoto.item);
  admFotoMsg(t('wz.photoRemoved'), true);
  admRenderFotoPreview();
});

/* ============================================================
   TAB FITUR EKSPLORASI (Budaya / Pesawat / Hotel / Cuaca)
   + CUACA ASEAN NYATA (Open-Meteo)
   ============================================================ */
function renderASEANWeather() {
  const box = $('#aseanWeather'); if (!box) return;
  box.innerHTML = Object.keys(COUNTRIES).map(k => {
    const c = COUNTRIES[k];
    const w = LIVE[k];
    const rain = w ? Math.round(w.rain || w.rainToday || 0) : null;
    return '<button type="button" class="wx-card" data-wx-open="' + k + '">' +
      '<span class="wx-card__flag">' + c.flag + '</span>' +
      '<span class="wx-card__main"><b>' + esc(cname(c)) + '</b><small>' + esc(c.popCity) + ' · ' + esc(hhmm(nowAt(tzOf(k)))) + '</small></span>' +
      '<span class="wx-card__ic"><svg><use href="#ic-' + wxIcon(k) + '"/></svg></span>' +
      '<span class="wx-card__temp"><strong>' + wxTemp(k) + '°C</strong><small>' + esc(wxDesc(k)) + (rain !== null ? ' · ' + rain + '%' : '') + '</small></span>' +
      '</button>';
  }).join('');
}
/* Budaya dari Wikipedia + Wikidata + Wikimedia Commons, plus UNESCO, World Bank, Nager.Date. */
function syncNum(n, digits = 0) {
  try { return new Intl.NumberFormat(state.lang === 'en' ? 'en-US' : 'id-ID', { maximumFractionDigits: digits }).format(n); }
  catch { return String(n); }
}
function syncCompact(n) {
  if (!Number.isFinite(n)) return '-';
  if (n >= 1e12) return syncNum(n / 1e12, 2) + pick(' T', 'T');
  if (n >= 1e9) return syncNum(n / 1e9, 1) + pick(' M', 'B');
  if (n >= 1e6) return syncNum(n / 1e6, 1) + pick(' jt', 'M');
  if (n >= 1e3) return syncNum(n / 1e3, 0) + pick(' rb', 'K');
  return syncNum(n);
}
function syncExtrasHtml(key) {
  const S = window.NAVORA_SYNC || {};
  const wb = (S.worldbank && S.worldbank[key]) || null;
  const un = (S.unesco && S.unesco[key]) || [];
  const hol = (S.holidays && S.holidays[key]) || null;
  let html = '';
  if (wb) {
    const parts = [];
    if (wb.population) parts.push(esc(t('sync.pop')) + ': <b>' + esc(syncCompact(wb.population.value)) + '</b>');
    if (wb.gdp) parts.push(esc(t('sync.gdp')) + ': <b>US$' + esc(syncCompact(wb.gdp.value)) + '</b>');
    if (wb.gdpPerCapita) parts.push(esc(t('sync.gdppc')) + ': <b>US$' + esc(syncNum(wb.gdpPerCapita.value, 0)) + '</b>');
    if (wb.lifeExpectancy) parts.push(esc(t('sync.life')) + ': <b>' + esc(syncNum(wb.lifeExpectancy.value, 1)) + ' ' + pick('th', 'yrs') + '</b>');
    if (wb.internetUsers) parts.push(esc(t('sync.net')) + ': <b>' + esc(syncNum(wb.internetUsers.value, 1)) + '%</b>');
    if (parts.length) html += '<div class="sc-data"><span class="sc-data__label">' + esc(t('sync.worldbank')) + '</span>' +
      parts.map(p => '<span class="sc-pill">' + p + '</span>').join('') + '</div>';
  }
  if (un.length) {
    const items = un.map(x => '<li><a href="' + esc(x.url || '#') + '" target="_blank" rel="noopener noreferrer">' + esc(x.name) + '</a>' +
      (x.year ? ' <small>(' + esc(String(x.year)) + ')</small>' : '') + '</li>').join('');
    html += '<details class="sc-fold"><summary><b>' + esc(t('sync.unesco')) + '</b> <span>' + un.length + '</span></summary><ul class="sc-unesco">' + items + '</ul></details>';
  }
  if (hol && Array.isArray(hol.items)) {
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = hol.items.filter(h => h.date >= today).slice(0, 4);
    const list = (upcoming.length ? upcoming : hol.items.slice(0, 3));
    html += '<details class="sc-fold"><summary><b>' + esc(t('sync.holidays')) + '</b> <span>' + hol.year + ' · ' + hol.count + '</span></summary><ul class="sc-holidays">' +
      list.map(h => '<li><b>' + esc(h.date) + '</b> ' + esc(h.name) + '</li>').join('') + '</ul></details>';
  } else if (S.holidays && Object.keys(S.holidays).length) {
    html += '<p class="sc-row sc-hol-note">' + esc(t('sync.nagerNote')) + '</p>';
  }
  const up = (S.updated && (S.updated.worldbank || S.updated.culture)) || '';
  if (up) {
    const dt = new Date(up);
    html += '<p class="sc-sync-at">' + esc(t('sync.lastSync')) + ': ' + esc(isNaN(dt.getTime()) ? up : dt.toLocaleString(state.lang === 'en' ? 'en-GB' : 'id-ID', { dateStyle: 'medium', timeStyle: 'short' })) + '</p>';
  }
  return html ? '<div class="sc-extras">' + html + '</div>' : '';
}
let syncCultureKey = '';
function renderSyncCulture() {
  const box = $('#cultureSync');
  if (!box) return;
  const data = (window.NAVORA_SYNC && window.NAVORA_SYNC.culture) || {};
  const keys = Object.keys(COUNTRIES).filter(k => data[k]);
  if (!keys.length) {
    box.innerHTML = '<p class="flight-empty">' + esc(t('sync.empty')) + '</p>';
    return;
  }
  if (!data[syncCultureKey]) {
    const pref = state.weather;
    syncCultureKey = (pref && data[pref]) ? pref : keys[0];
  }
  const c = data[syncCultureKey];
  const co = COUNTRIES[syncCultureKey];
  const chips = Object.keys(COUNTRIES).map(k =>
    '<button type="button" class="sc-chip' + (k === syncCultureKey ? ' is-active' : '') + '" data-sync-country="' + k + '">' +
    COUNTRIES[k].flag + ' ' + esc(cname(COUNTRIES[k])) + '</button>').join('');
  const curated = (window.NAVORA_CULTURE_PHOTOS && window.NAVORA_CULTURE_PHOTOS[syncCultureKey]) || null;
  const img = (curated && curated.hero) || c.image || ((c.gallery || [])[0] || {}).url || co.img;
  const gallerySrc = (curated && curated.gallery && curated.gallery.length) ? curated.gallery : (c.gallery || []);
  const gallery = gallerySrc.filter(g => g.url && g.url !== img).slice(0, 8).map(g =>
    '<a class="sc-shot" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="' + esc(g.url) + '" alt="' + esc(g.title || cname(co)) + '"></a>').join('');
  const langs = (c.langs || []).map(x => '<span class="sc-tag">' + esc(x) + '</span>').join('');
  const currencies = (c.currencies || []).map(x => '<span class="sc-tag sc-tag--soft">' + esc(x) + '</span>').join('');
  box.innerHTML = '<div class="sc-chips">' + chips + '</div>' +
    '<article class="sc-card">' +
    '<div class="sc-card__img"><img loading="lazy" src="' + esc(img) + '" alt="' + esc(c.title || cname(co)) + '"></div>' +
    '<div class="sc-card__body">' +
    '<p class="sc-kicker">' + co.flag + ' ' + esc(cname(co)) + '</p>' +
    '<h4>' + esc(c.title || cname(co)) + '</h4>' +
    (c.extract ? '<p class="sc-extract">' + esc(c.extract) + '</p>' : '') +
    (langs ? '<p class="sc-row"><b>' + esc(t('sync.langs')) + ':</b> ' + langs + '</p>' : '') +
    (currencies ? '<p class="sc-row"><b>' + esc(t('sync.currency')) + ':</b> ' + currencies + '</p>' : '') +
    syncExtrasHtml(syncCultureKey) +
    (gallery ? '<div class="sc-gallery">' + gallery + '</div>' : '') +
    '<div class="sc-foot"><span>' + esc(t('sync.source')) + '</span>' +
    (c.wiki ? '<a class="sc-link" href="' + esc(c.wiki) + '" target="_blank" rel="noopener noreferrer">' + esc(t('sync.read')) + ' →</a>' : '') +
    '</div></div></article>';
}
const _cultureSync = $('#cultureSync');
if (_cultureSync) _cultureSync.addEventListener('click', e => {
  const b = e.target.closest('[data-sync-country]');
  if (!b) return;
  syncCultureKey = b.dataset.syncCountry;
  renderSyncCulture();
});

function setExpTab(tab) {
  state.expTab = tab || 'budaya';
  $$('#expTabs button').forEach(b => b.classList.toggle('is-active', b.dataset.etab === state.expTab));
  $$('.exp-panel').forEach(p => { p.hidden = p.dataset.epanel !== state.expTab; });
  const v = $('#view-eksplorasi'); if (v) v.scrollTop = 0;
  if (state.expTab === 'budaya') renderSyncCulture();
  if (state.expTab === 'cuaca') renderASEANWeather();
  if (state.expTab === 'pesawat') renderDepartures();
  if (state.expTab === 'hotel') renderHotels();
}
const _expTabs = $('#expTabs');
if (_expTabs) _expTabs.addEventListener('click', e => {
  const b = e.target.closest('[data-etab]');
  if (b) setExpTab(b.dataset.etab);
});
const _aseanWeather = $('#aseanWeather');
if (_aseanWeather) _aseanWeather.addEventListener('click', e => {
  const b = e.target.closest('[data-wx-open]');
  if (b) openWeather(b.dataset.wxOpen);
});

/* ============================================================
   INIT
   ============================================================ */
(function init() {
  let savedDark = false;
  let savedLang = 'id';
  try {
    savedDark = localStorage.getItem('navora:dark') === '1';
    savedLang = localStorage.getItem('navora:lang') === 'en' ? 'en' : 'id';
  } catch {}
  applyDark(savedDark, false);
  applyLang(savedLang, false);
  renderChecklist();
  renderNotes();
  renderSavedPanel();
  ensureAdminAccounts();
  const savedUser = currentUser();
  if (savedUser) enterApp(savedUser); else showAuthMode('signin');
  seedSyncWeather();
  renderWorldClock();
  renderWeather();
  renderFlightCard();
  renderDepartures();
  renderHotels();
  renderSyncCulture();
  loadJournal();
  ensureAdminFlag();
  loadGuideEntries();
  loadWisataPlaces();
  initMap();
  startFeature();
  clockTick();
  setInterval(clockTick, 1000);
  loadLiveWeather();
  setInterval(loadLiveWeather, 600000);
  setInterval(() => {
    if (document.hidden) return;
    const box = $('#flightCard');
    if (!box || !box.offsetParent) return;
    const ap = flySelAirport();
    if (ap) fetchLiveDepartures(ap, true);
  }, 60000);
})();
