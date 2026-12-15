/* ============================================================
   NAVORA — Ensiklopedia ASEAN
   Data: fakta negara, daerah/provinsi, kuliner, budaya,
   bahasa daerah, oleh-oleh, dan mata uang.
   ============================================================ */

const GUIDE = {
  indonesia: {
    fact: 'Negara kepulauan terbesar di dunia: lebih dari 17.000 pulau dan lebih dari 700 bahasa daerah.',
    cityFact: 'DI Yogyakarta satu-satunya provinsi yang dipimpin sultan aktif sebagai gubernur turun-temurun. Di Papua, Puncak Jaya menyimpan salju abadi di wilayah tropis.',
    lang: 'Bahasa Indonesia. Bahasa daerah utama: Jawa, Sunda, Bali, Batak, Minang, Bugis, dan 700+ bahasa lain.',
    cur: { name: 'Rupiah', code: 'IDR', sym: 'Rp', note: 'Uang kertas Rp1.000–Rp100.000 dan koin. QRIS sudah terhubung dengan Malaysia, Thailand, dan Singapura.' },
    groups: [
      {
        t: 'Pulau Sumatra', s: '10 provinsi',
        facts: [
          ['Aceh', 'Satu-satunya provinsi dengan hukum syariat Islam, dan titik paling barat Indonesia di Sabang.'],
          ['Sumatera Utara', 'Danau Toba, danau vulkanik terbesar di dunia, dengan Pulau Samosir di tengahnya.'],
          ['Sumatera Barat', 'Kekerabatan matrilineal (garis ibu) suku Minangkabau, terbesar di dunia.'],
          ['Riau', 'Penghasil minyak bumi dan kelapa sawit utama di Indonesia.'],
          ['Kepulauan Riau', 'Lebih dari 2.400 pulau; berbatasan langsung dengan Singapura dan Malaysia.'],
          ['Jambi', 'Candi Muaro Jambi, kompleks Hindu-Buddha terluas di Asia Tenggara (±3.981 ha).'],
          ['Sumatera Selatan', 'Jembatan Ampera di Palembang; pusat Kerajaan Sriwijaya pada masa lampau.'],
          ['Bangka Belitung', 'Penghasil timah terbesar Indonesia; terkenal dengan pantai batu granit raksasa.'],
          ['Bengkulu', 'Tempat ditemukannya Rafflesia arnoldii; lokasi pengasingan Presiden Soekarno.'],
          ['Lampung', 'Taman Nasional Way Kambas (konservasi gajah Sumatra) dan Gunung Anak Krakatau.'],
        ],
      },
      {
        t: 'Pulau Jawa', s: '6 provinsi',
        facts: [
          ['DKI Jakarta', 'Pusat ekonomi Indonesia dan kota dengan gedung pencakar langit terbanyak di Asia Tenggara.'],
          ['Banten', 'Taman Nasional Ujung Kulon, habitat terakhir badak jawa (Rhinoceros sondaicus).'],
          ['Jawa Barat', 'Provinsi dengan penduduk terbanyak di Indonesia, lebih dari 50 juta jiwa.'],
          ['Jawa Tengah', 'Candi Borobudur, candi Buddha terbesar di dunia, dibangun pada abad ke-8.'],
          ['DI Yogyakarta', 'Provinsi istimewa yang dipimpin Sultan Hamengkubuwono secara turun-temurun.'],
          ['Jawa Timur', 'Kawah Ijen di Banyuwangi, fenomena api biru langka di dunia.'],
        ],
      },
      {
        t: 'Bali & Nusa Tenggara', s: '3 provinsi',
        rows: [
          ['Bali (Denpasar)', 'Ayam Betutu, Babi Guling, Lawar', 'Ngaben, Nyepi, Melasti', 'Bali', 'Pie Susu, Kacang Disco, Kain Endek/Udeng'],
          ['NTB (Mataram, Bima)', 'Ayam Taliwang, Plecing Kangkung', 'Bau Nyale, Peresean', 'Sasak, Samawa, Mbojo', 'Mutiara Lombok, Susu Kuda Liar, Kain Tenun Sasak'],
          ['NTT (Kupang, Labuan Bajo)', "Se'i Sapi, Jagung Bose", 'Pasola (Sumba), Caci (Manggarai)', 'Dawan, Manggarai, Lamaholot', 'Kain Tenun Ikat, Kopi Flores Bajawa, Sasando mini'],
        ],
      },
      {
        t: 'Pulau Kalimantan', s: '5 provinsi',
        rows: [
          ['Kalimantan Barat (Pontianak)', 'Bubur Pedas, Pengkang', 'Naik Dango, Cap Go Meh Singkawang', 'Melayu Pontianak, Dayak, Hakka', 'Lempok Durian, Lidah Buaya Pontianak, Kain Corak Insang'],
          ['Kalimantan Tengah (Palangka Raya)', 'Juhu Singkah (umbut rotan)', 'Tiwah (upacara kematian Dayak Ngaju)', 'Dayak Ngaju, Banjar', 'Kalakai, Anyaman Rotan, Batu Kecubung'],
          ['Kalimantan Selatan (Banjarmasin)', 'Soto Banjar, Ketupat Kandangan', 'Pasar Terapung Lok Baintan, Baayun Maulid', 'Banjar', 'Kain Sasirangan, Amplang, Intan Martapura'],
          ['Kalimantan Timur (Samarinda, Balikpapan)', 'Ayam Cincane, Nasi Bekepor', 'Erau (Kutai), Hudoq', 'Kutai, Banjar, Dayak', 'Amplang Kuku Macan, Batik Kaltim, Manik-manik Dayak'],
          ['Kalimantan Utara (Tarakan)', 'Kepiting Soka, Lawa', 'Iraw Tengkayu', 'Tidung, Bulungan, Dayak', 'Ikan Asin Richa, Batik Kaltara, Terasi Tarakan'],
        ],
      },
      {
        t: 'Pulau Sulawesi', s: '6 provinsi',
        rows: [
          ['Sulawesi Utara (Manado)', 'Tinutuan (Bubur Manado), Cakalang Fufu', 'Pengucapan Syukur, Tari Kabasaran', 'Melayu Manado, Minahasa', 'Klappertaart, Cakalang Fufu, Pala Manis'],
          ['Gorontalo', 'Binte Biluhuta (milu siram)', 'Tumbilotohe (malam pasang lampu)', 'Gorontalo', 'Kue Karawo, Kain Sulam Karawo, Pia Saronde'],
          ['Sulawesi Tengah (Palu)', 'Kaledo (kaki lembu Donggala)', "Balia, Mora'a", 'Kaili, Pamona', 'Bawang Goreng Palu, Kain Tenun Donggala'],
          ['Sulawesi Barat (Mamuju)', 'Jepa, Bau Peapi', "Sayyang Pattu'du (kuda menari)", 'Mandar', 'Kain Sutera Mandar, Kue Paso'],
          ['Sulawesi Selatan (Makassar)', 'Coto Makassar, Konro, Pisang Epe', "Rambu Solo' (Toraja), Mappalili", 'Makassar, Bugis, Toraja', 'Otak-otak Makassar, Markisa, Kopi Toraja, Minyak Gosok Cap Tawon'],
          ['Sulawesi Tenggara (Kendari)', 'Sinonggi, Kabuto', 'Karia, Posuo', 'Tolaki, Muna, Wolio', 'Kacang Mete Kendari, Kain Tenun Buton'],
        ],
      },
      {
        t: 'Maluku & Papua', s: '8 provinsi',
        rows: [
          ['Maluku (Ambon)', 'Papeda, Ikan Kuah Kuning', 'Pukul Sapu, Cuci Negeri', 'Melayu Ambon', 'Minyak Kayu Putih, Kenari, Bagea'],
          ['Maluku Utara (Ternate)', 'Gohu Ikan, Popeda', 'Kololi Kie, Bambu Gila', 'Ternate, Tidore', 'Halua Kenari, Cengkih & Pala, Batik Ternate'],
          ['Papua & Papua Pegunungan (Jayapura, Wamena)', 'Papeda, Udang Selingkuh', 'Bakar Batu, Festival Lembah Baliem', 'Melayu Papua, Dani', 'Noken (tas rajut), Batik Papua, Kopi Wamena'],
          ['Papua Barat & Barat Daya (Manokwari, Sorong)', 'Ikan Bakar Manokwari, Sate Ulat Sagu', 'Mansorandak (injak piring)', 'Melayu Papua, Biak', 'Abon Gulung, Kerajinan Kulit Kayu, Mutiara Raja Ampat'],
          ['Papua Tengah & Selatan (Timika, Merauke)', 'Sagu Sep, Rusa Rica-rica', 'Ukiran Asmat, Ndambu', 'Kamoro, Asmat, Marind', 'Ukiran Kayu Asmat, Dendeng Rusa'],
        ],
        note: 'Puncak Jaya (Carstensz Pyramid) di Papua Tengah adalah gunung tertinggi Indonesia. Papua Pegunungan satu-satunya provinsi tanpa garis pantai. Raja Ampat menyimpan sekitar 75% spesies terumbu karang dunia.',
      },
    ],
  },

  malaysia: {
    fact: 'Satu-satunya negara ASEAN yang wilayahnya terbelah dua oleh Laut Cina Selatan: Semenanjung Malaya dan Pulau Kalimantan.',
    cityFact: 'Sarawak punya Sarawak Chamber, gua bawah tanah terluas di dunia (Gunung Mulu). George Town (Penang) dijuluki ibu kota kuliner jalanan Asia dan situs Warisan Dunia UNESCO.',
    lang: 'Bahasa Melayu (Melayu Malaysia) sebagai bahasa resmi, ditambah Inggris, Mandarin, Tamil, serta bahasa etnis seperti Iban dan Kadazan.',
    cur: { name: 'Ringgit Malaysia', code: 'MYR', sym: 'RM', note: 'Namanya berarti "bergerigi", merujuk pada tepi koin perak Spanyol zaman dulu.' },
    groups: [
      {
        t: 'Semenanjung Malaysia', s: '11 negara bagian',
        facts: [
          ['Johor', 'Satu-satunya negara bagian dengan pantai di timur dan barat; berbatasan dengan Singapura lewat Tambak Johor. Tanjung Piai adalah ujung paling selatan daratan Asia.'],
          ['Kedah', 'Dijuluki "Jelapang Padi Malaysia"; menaungi Kepulauan Langkawi yang bebas bea cukai.'],
          ['Kelantan', 'Pusat pelestarian budaya Melayu tradisional seperti wayang kulit dan wau bulan.'],
          ['Melaka', 'Pusat kesultanan maritim terbesar Asia Tenggara pada abad ke-15; kota tuanya Warisan Dunia UNESCO.'],
          ['Negeri Sembilan', 'Satu-satunya negara bagian dengan adat matrilineal (Adat Perpatih) dari migrasi Minangkabau.'],
          ['Pahang', 'Negara bagian terluas di Semenanjung; Taman Negara (hutan hujan tertua di dunia) dan Genting Highlands.'],
          ['Perak', 'Penghasil bijih timah terbesar dunia pada akhir abad ke-19; gua batu kapur purba di Lembah Lenggong.'],
          ['Perlis', 'Negara bagian terkecil, berbatasan langsung dengan Thailand di utara.'],
          ['Pulau Pinang', 'Dijuluki "Mutiara dari Timur"; Jembatan Pulau Pinang dan George Town dengan arsitektur kolonial.'],
          ['Selangor', 'Negara bagian terkaya dan terpadat; lokasi KLIA di Sepang.'],
          ['Terengganu', 'Garis pantai panjang di Laut Cina Selatan; pusat batik dan songket; Pulau Redang dan Perhentian.'],
        ],
      },
      {
        t: 'Malaysia Timur (Kalimantan)', s: '2 negara bagian',
        facts: [
          ['Sabah', 'Dijuluki "Negeri di Bawah Bayu"; Gunung Kinabalu (4.095 mdpl), gunung tertinggi Malaysia.'],
          ['Sarawak', 'Negara bagian terluas, dijuluki "Bumi Kenyalang"; Gua Mulu dengan Sarawak Chamber terbesar di dunia.'],
        ],
      },
      {
        t: 'Wilayah Persekutuan', s: '3 wilayah federal',
        facts: [
          ['Kuala Lumpur', 'Ibu kota resmi dan pusat keuangan; Menara Kembar Petronas, menara kembar tertinggi di dunia.'],
          ['Putrajaya', 'Pusat administrasi federal, dirancang sebagai "kota taman cerdas" dengan arsitektur bernuansa Islam.'],
          ['Labuan', 'Kepulauan lepas pantai Sabah; pusat keuangan lepas pantai dan zona bebas pajak.'],
        ],
      },
    ],
  },

  singapura: {
    fact: 'Satu-satunya negara kota berdaulat penuh di Asia Tenggara, dan satu dari tiga negara kota tersisa di dunia bersama Monako dan Vatikan.',
    cityFact: 'Jewel Changi Airport punya air terjun dalam ruangan tertinggi di dunia (HSBC Rain Vortex) setinggi 40 meter.',
    lang: 'Empat bahasa resmi: Inggris, Mandarin, Melayu, dan Tamil. Inggris dipakai sehari-hari.',
    cur: { name: 'Dolar Singapura', code: 'SGD', sym: 'S$', note: 'Nilai tukar terkuat di ASEAN; dipatok 1:1 dengan Dolar Brunei.' },
    groups: [
      {
        t: 'Wilayah Perencanaan', s: '5 region (URA)',
        rows: [
          ['Central Region (Marina Bay, Chinatown, Kampong Glam)', 'Chilli Crab, Hainanese Chicken Rice, Laksa Katong, Kaya Toast', 'Chingay Parade, perayaan Imlek, Hari Raya, Deepavali', 'Inggris, Mandarin, Melayu, Tamil', 'Selai Kaya, Bak Kwa, Miniatur Merlion, Parfum Anggrek'],
          ['East Region (Changi, Katong, Bedok)', 'Katong Laksa, Popiah, Kueh Peranakan', 'Budaya Peranakan (Baba-Nyonya) dan Melayu pesisir', 'Inggris, Melayu, Hokkien', 'Kue Pandan Chiffon Bengawan Solo, suvenir Jewel Changi'],
          ['North & North-East (Woodlands, Punggol, Pulau Ubin)', 'Seafood Punggol, Nasi Lemak Changi', 'Budaya kampung tradisional di Pulau Ubin', 'Inggris, Mandarin, Melayu', 'Camilan lokal dan kerajinan tangan komunitas'],
          ['West Region (Jurong, Bukit Timah)', 'Rojak Singapura, Satay Bee Hoon', 'Budaya komunitas modern dan kampus', 'Inggris, Mandarin, Tamil', 'Suvenir Science Centre dan Bird Paradise'],
        ],
      },
    ],
  },

  filipina: {
    fact: 'Negara dengan mayoritas penduduk Katolik terbesar di Asia, dan memiliki lebih dari 7.600 pulau.',
    cityFact: 'Manila salah satu kota terpadat di dunia. Palawan berulang kali dinobatkan pulau terbaik dunia karena Sungai Bawah Tanah Puerto Princesa, satu dari tujuh keajaiban alam dunia.',
    lang: 'Filipino (berbasis Tagalog) dan Inggris sebagai bahasa resmi, ditambah lebih dari 170 bahasa daerah seperti Cebuano, Ilocano, dan Hiligaynon.',
    cur: { name: 'Peso Filipina', code: 'PHP', sym: '₱', note: 'Satu-satunya negara di Asia yang memakai istilah Peso karena pengaruh sejarah kolonial Spanyol.' },
    groups: [
      {
        t: 'Metro Manila (NCR)', s: 'Manila, Quezon City, Makati',
        rows: [
          ['Manila (Intramuros, Quiapo, Binondo)', 'Adobo, Sinigang, Halo-Halo, Lumpia Togue', 'Pesta Black Nazarene, Simbang Gabi (misa Natal subuh), tur kota bertembok Intramuros dan Benteng Santiago', 'Tagalog/Filipino, Inggris', 'Polvoron, mangga kering, kerajinan Capiz, kaos suvenir Kultura'],
          ['Quezon City', 'Pansit Malabon, Bulalo, Bibingka, Halo-Halo', 'Taman Peringatan Quezon, Universitas Filipina Diliman, museum dan festival kuliner jalanan', 'Tagalog/Filipino, Inggris', 'Kakanin (kue beras), Ube Jam, kerajinan tangan lokal'],
          ['Makati & Bonifacio Global City', 'Kuliner internasional, Sisig, Kare-Kare, hidangan adobo modern', 'Museum Ayala, taman Greenbelt, distrik Poblacion', 'Tagalog/Filipino, Inggris', 'Produk desain lokal, kopi Barako, cokelat tablea'],
        ],
        note: 'Metro Manila adalah ibu kota negara dan pusat pemerintahan. Manila adalah kota tertua di antara kota-kotanya; Binondo di Manila adalah Chinatown tertua di dunia.',
      },
      {
        t: 'Luzon Utara & Tengah', s: 'Baguio, Vigan, Pampanga, Ifugao',
        rows: [
          ['Baguio (Benguet)', 'Pinikpikan, Sisig Benguet, hidangan stroberi', 'Festival Bunga Panagbenga, Session Road, Taman Burnham', 'Ilocano, Kankanaey, Tagalog, Inggris', 'Selai stroberi & Ube Jam Baguio, sayur segar, kerajinan pinus'],
          ['Vigan (Ilocos Sur)', 'Bagnet & Longganisa Vigan, Pinakbet, Empanada', 'Jalan batu Calle Crisologo, kalesa (kereta kuda), Festival Kannawidan', 'Ilocano, Tagalog, Inggris', 'Kain Inabel, tembikar Burnay, kerupuk Chicharon'],
          ['Pampanga (San Fernando, Angeles)', 'Sisig (asal Pampanga), Kare-Kare, Morcon, Bringhe', 'Patung raksasa di San Fernando, Festival Lentera Raksasa (Linggo ning Pamana)', 'Kapampangan, Tagalog, Inggris', 'Turron de Casuy, Pastillas de Leche, kerajinan kayu'],
          ['Ifugao & Banaue', 'Pinikpikan, Etag (daging asap), nasi merah dataran tinggi', 'Sawah teras Banaue warisan dunia UNESCO, tato tradisional Wang-Od di Buscalan', 'Ifugao, Ilocano, Tagalog, Inggris', 'Kain tenun Ifugao, ukiran kayu, kopi dataran tinggi'],
          ['Sagada (Mountain Province)', 'Pinikpikan, Sagada Yoghurt, kopi Arabika Sagada', 'Makam gantung di tebing, Gua Sumaguing, Festival Langjuan', 'Kankanaey, Ilocano, Tagalog, Inggris', 'Kopi Sagada, kerajinan anyaman, ukiran kayu'],
        ],
      },
      {
        t: 'Luzon Selatan & Bicol', s: 'Batangas, Albay, Palawan, Tabaco, Iriga, Masbate, Sorsogon',
        rows: [
          ['Batangas & Taal', 'Bulalo Batangas, Adobong Dilaw, Lomi', 'Gunung Taal (gunung berapi di danau di pulau), Kota Taal warisan Spanyol, Festival Sublian', 'Tagalog (dialek Batangas), Inggris', 'Kopi Barako, kue Balaw-Balaw, kerajinan bambu'],
          ['Albay & Legazpi (Bicol)', 'Bicol Express, Laing, Pinangat, Kinunot', 'Gunung Mayon berbentuk kerucut sempurna, Festival Magayon, Cagsawa Ruins', 'Bikolano, Tagalog, Inggris', 'Keripik Pili Nut, Abaca craft, Pinangat kemasan'],
          ['Palawan (Puerto Princesa, El Nido, Coron)', 'Tamilok (ulat kayu bakau di hidangan Palawan), Kinilaw, hidangan laut segar', 'Sungai Bawah Tanah Puerto Princesa (warisan dunia), Laguna Bacuit El Nido, snorkeling bangkai kapal di Coron', 'Tagalog (Palawaneno), Cuyonon, Inggris', 'Mutiara Palawan, kerajinan cashew, kain tenun'],
          ['Tabaco (Albay)', 'Kandingga, Tinutungan na Manok', 'Tabaco dijuluki Cutlery Capital of the Philippines karena industri pandai besi pembuat pisau, gunting, dan parang. Festival Tabak. Wisata: Mayon Skyline View Deck, Pulau San Miguel', 'Bikolano, Tagalog, Inggris', 'Pisau, gunting, dan parang Tabaco; kerajinan pandai besi lokal'],
          ['Iriga (Camarines Sur)', 'Kinunot (ikan pari masak santan dan daun kelor)', 'Iriga dijuluki City of Character, di kaki Gunung Iriga. Danau Buhi di dekatnya adalah habitat sinarapan, ikan gobi komersial terkecil di dunia. Festival Tinagba. Wisata: Emerald Grotto, Danau Buhi', 'Bikolano, Rinconada, Tagalog, Inggris', 'Kerajinan lokal Rinconada; produk ikan Danau Buhi'],
          ['Masbate City (Masbate)', 'Carmela Molido (manisan ubi dan kelapa), daging sapi Masbate', 'Masbate adalah ibu kota peternakan sapi Filipina dengan budaya koboi. Rodeo Masbateño adalah festival koboi tahunan terbesar di Asia. Wisata: Buntod Reef Marine Sanctuary, Pantai Bugsayon', 'Masbateño, Cebuano, Inggris', 'Molido Masbate; produk kulit sapi'],
          ['Sorsogon City (Sorsogon)', 'Timitim (kue singkong kukus), Pili Nuts (kacang khas Bicol)', 'Kota paling selatan di Pulau Luzon dan pintu gerbang terdekat ke wisata berenang bersama hiu paus (butanding) di Donsol. Festival Kasanggayahan. Wisata: Rompeolas Baywalk, Pepita Park', 'Bikolano (Sorsoganon), Tagalog, Inggris', 'Pili Nuts Sorsogon; kerajinan lokal Bicol'],
        ],
        note: 'Palawan adalah provinsi terluas di Filipina. El Nido dan Coron terkenal untuk tur pulau dan laguna; Puerto Princesa adalah ibu kota Palawan.',
      },
      {
        t: 'Visayas Barat (Region VI)', s: 'Iloilo City, Passi, Roxas City, Negros Occidental, Boracay',
        rows: [
          ['Iloilo City', 'La Paz Batchoy, Pancit Molo, Kansi, hidangan laut', 'Festival Dinagyang, Jalan Jaro dan Calle Real, bangunan warisan kolonial', 'Hiligaynon, Cebuano, Inggris', 'Barquillos, Pinyato, kerajinan banig'],
          ['Boracay (Aklan)', 'Hidangan laut pantai, Chicken Inasal, Chori Burger', 'Pasir Putih (White Beach), matahari terbenam, olahraga air; pulau pernah ditutup untuk rehabilitasi pada 2018', 'Akeanon, Cebuano, Inggris', 'Mutiara kerang, sabun kelapa alami, kaos pantai'],
          ['Passi (Iloilo)', 'Bingka, olahan nanas manis', 'Passi dijuluki Sweet City in the Heart of Panay karena perkebunan nanas dan tebu; satu-satunya kota di Provinsi Iloilo selain Iloilo City. Festival Pintados de Pasi. Wisata: Gua Tinagong Dagat, Air Terjun Bito-on', 'Hiligaynon, Cebuano, Inggris', 'Olahan nanas Passi; Bingka'],
          ['Roxas City (Capiz)', 'Diwal (kerang sayap malaikat), Kapusuan, hidangan laut segar', 'Roxas dijuluki Seafood Capital of the Philippines karena hasil laut melimpah. Festival Sinadya sa Halaran. Wisata: Pantai Baybay, lonceng Gereja Santa Monica, salah satu lonceng gereja terbesar di Asia di perbatasan Panay', 'Capiznon, Cebuano, Inggris', 'Diwal kering; kerajinan kerang Capiz'],
          ['Bago (Negros Occidental)', 'Lumpiang Ubod, KBL (Kadyos, Baboy, Langka)', 'Bago dijuluki Home of Historical and Natural Treasures dan lumbung padi utama Negros. Festival Babaylan. Wisata: Balay ni Tan Juan, Air Terjun Buenos Aires', 'Hiligaynon, Cebuano, Inggris', 'Beras Bago; kerajinan lokal Negros'],
          ['Cadiz (Negros Occidental)', 'Ikan kering (bulad), kerupuk ikan, hidangan laut segar', 'Cadiz dijuluki City of Whales setelah puluhan paus sperma terdampar di masa lalu; sentra perikanan utara Negros. Festival Dinagsa. Wisata: Pulau Lakawon, Cadiz Park', 'Hiligaynon, Cebuano, Inggris', 'Ikan kering Cadiz; kerupuk ikan'],
          ['Escalante (Negros Occidental)', 'Lamayo (ikan asin setengah kering), Kinilaw', 'Kota pelabuhan di timur laut Negros yang menghadap Pulau Cebu, saksi perjuangan demokrasi lokal. Festival Manlambus. Wisata: Pantai dan resor pesisir Danao, Pulau Jomabo', 'Hiligaynon, Cebuano, Inggris', 'Lamayo Escalante; hidangan laut kering'],
          ['Himamaylan (Negros Occidental)', 'Talaba (tiram segar), Piaya', 'Pernah menjadi ibu kota pertama Provinsi Negros Occidental pada akhir abad ke-19. Festival Himayaan. Wisata: Gereja Our Lady of the Snows, pesisir barat Negros', 'Hiligaynon, Cebuano, Inggris', 'Piaya Himamaylan; tiram segar'],
          ['Kabankalan (Negros Occidental)', 'Sinugba na Manok (ayam bakar), Buko Pie lokal', 'Kota terluas di Provinsi Negros Occidental dan pusat perdagangan selatan pulau. Festival Sinulog de Kabankalan. Wisata: Air Terjun Mag-aso, Gua Balicaocao', 'Hiligaynon, Cebuano, Inggris', 'Buko Pie Kabankalan; kerajinan lokal'],
          ['La Carlota (Negros Occidental)', 'Lumpia Ubod, gula muscovado organik', 'Dijuluki Drumbeating Capital of Negros, terkenal dengan perkebunan tebu di kaki Gunung Berapi Kanlaon. Festival Pasalamat. Wisata: kaki Gunung Kanlaon, Pemandian Air Panas Bucalan', 'Hiligaynon, Cebuano, Inggris', 'Gula muscovado organik; lumpia ubod'],
          ['Sagay (Negros Occidental)', 'Lamayo, hidangan kerang laut segar', 'Memiliki Sagay Marine Reserve seluas 32.000 hektare yang melindungi terumbu karang dan kima raksasa. Festival Sinigayan. Wisata: Pulau Carbin Reef, Suyac Island Mangrove Eco-Park', 'Hiligaynon, Cebuano, Inggris', 'Hidangan laut segar Sagay; kerajinan mangrove'],
          ['San Carlos (Negros Occidental)', 'Batchoy ala Negros, ikan bakar segar', 'Salah satu kota terbersih dan terhijau di Filipina, pelopor pembangkit listrik tenaga surya besar. Festival Pintaflores. Wisata: Pulau Sipaway, People\'s Park', 'Hiligaynon, Cebuano, Inggris', 'Batchoy Negros; produk surya lokal'],
          ['Silay (Negros Occidental)', 'Guapple Pie (pai jambu kristal), Lumpia Ubod', 'Dijuluki Paris of Negros karena lebih dari 30 rumah bangsawan bergaya kolonial dilestarikan sebagai museum, warisan era gula. Wisata: Museum Balay Negrense, Hofilena Heritage House', 'Hiligaynon, Cebuano, Inggris', 'Guapple Pie Silay; suvenir warisan kolonial'],
          ['Sipalay (Negros Occidental)', 'Hidangan laut bakar, Kinilaw', 'Dijuluki Jewel of the Sugar Island karena teluk tersembunyi, tebing kapur, dan lokasi menyelam kelas dunia. Festival Pasaway. Wisata: Pantai Sugar Beach, Punta Ballo, Tinagong Dagat', 'Hiligaynon, Cebuano, Inggris', 'Kerajinan kerang Sipalay; suvenir pantai'],
          ['Talisay (Negros Occidental)', 'Chicken Inasal, Kakanin', 'Rumah bagi The Ruins, reruntuhan rumah mewah bergaya Italia yang dijuluki Taj Mahal of Negros. Festival Minuluan. Wisata: The Ruins, Campuestohan Highland Resort', 'Hiligaynon, Cebuano, Inggris', 'Kakanin Talisay; suvenir The Ruins'],
          ['Victorias (Negros Occidental)', 'Gula pasir dan manisan khas pabrik gula Victorias', 'Lokasi pabrik penyulingan gula terintegrasi terbesar di dunia dan gereja dengan lukisan dinding Angry Christ yang ikonik. Festival Kalamay. Wisata: Gereja St. Joseph the Worker (Angry Christ), Gawahon Eco-Park', 'Hiligaynon, Cebuano, Inggris', 'Manisan gula Victorias; gula kemasan pabrik'],
        ],
        note: 'Provinsi lain di Visayas Barat: Aklan (Boracay), Antique, Guimaras. Lihat juga entri Cebu, Iloilo, Bohol, dan Boracay.',
      },
      {
        t: 'Visayas Tengah (Region VII)', s: 'Tagbilaran, Bogo, Carcar, Danao, Dumaguete',
        rows: [
          ['Cebu City', 'Lechon Cebu (babi panggang utuh), Sutukil, Puso', 'Festival Sinulog untuk Santo Niño, Salib Magellan, Basilika Santo Niño', 'Cebuano (Bisaya), Inggris', 'Otap, gitar akustik Cebu, mangga kering Cebu'],
          ['Bohol', 'Calamay, Ube Kinampay, hidangan laut, lumpia ubi', 'Bukit Cokelat (Chocolate Hills), Suaka Tarsier, Sungai Loboc; lihat juga Tagbilaran', 'Cebuano/Boholano, Inggris', 'Kalamay Bohol, kerajinan anyaman, suvenir tarsier'],
          ['Tagbilaran (Bohol)', 'Kalamay (manisan ketan dalam batok kelapa), Peanut Kisses', 'Ibu kota Provinsi Bohol dan pintu gerbang ke Chocolate Hills dan tarsius. Festival Sandugo memperingati perjanjian darah 1565 antara Datu Sikatuna dan Miguel López de Legazpi. Wisata: Blood Compact Shrine, Katedral St. Joseph', 'Cebuano (Boholano), Inggris', 'Peanut Kisses; Kalamay Bohol'],
          ['Bogo (Cebu)', 'Pintos (kue jagung manis kukus), Otap', 'Pusat ekonomi dan transportasi utara Pulau Cebu, pintu gerbang ke Pulau Bantayan dan Malapascua. Festival Pintos. Wisata: Pulau Capitancillo Islet, Shrine of Our Lady of the Miraculous Medal', 'Cebuano, Inggris', 'Pintos Bogo; Otap Cebu'],
          ['Carcar (Cebu)', 'Chicharon Carcar (kerupuk kulit babi), Ampao, Lechon Carcar', 'Dijuluki Heritage City of Cebu dan Shoe Capital of the South karena bangunan kolonial dan industri sepatu kulit. Festival Kabkaban. Wisata: Museum Kota Carcar, Gereja St. Catherine of Alexandria', 'Cebuano, Inggris', 'Chicharon Carcar; sepatu kulit Carcar'],
          ['Danao (Cebu)', 'Tinap-anan (ikan asap), Toslob Buwa', 'Terkenal dengan industri perakitan senjata api tradisional buatan tangan (paltik) yang kini menjadi koperasi legal. Festival Karansa. Wisata: Danasan Eco Adventure Park, Gereja Santo Tomas de Villanueva', 'Cebuano, Inggris', 'Ikan asap Danao; kerajinan tembikar'],
          ['Naga (Cebu)', 'Bibingka, Ngohiong', 'Kota industri semen dan pembangkit listrik di pesisir tenggara Cebu dengan taman tepi laut modern. Festival Dagitab (Festival Cahaya). Wisata: Naga City Boardwalk, Pasilong sa Naga', 'Cebuano, Inggris', 'Bibingka Naga; suvenir boardwalk'],
          ['Talisay (Cebu)', 'Lechon Talisay, Budbud', 'Dijuluki Aqua City dan salah satu pusat lechon (babi guling) terenak di Cebu. Festival Halad Inasal. Wisata: Pantai Poblacion, Crocolandia Foundation', 'Cebuano, Inggris', 'Lechon Cebu; Budbud Talisay'],
          ['Toledo (Cebu)', 'Bibingka Toledo, hidangan laut Selat Tañon', 'Rumah bagi tambang tembaga terbuka (open-pit copper mine) terbesar di Filipina sejak era 1950-an. Festival Hinulawan. Wisata: Danau Malubog, Museum Kapilla Santa Ana', 'Cebuano, Inggris', 'Bibingka Toledo; kerajinan tembaga'],
          ['Bais (Negros Oriental)', 'Budbud Kabog (kue ketan jawawut), tiram segar', 'Terkenal untuk menonton lumba-lumba dan paus liar di Selat Tañon. Festival Hudyaka. Wisata: Manjuyod Sandbar (Maldives-nya Filipina), Teluk Bais', 'Cebuano, Inggris', 'Budbud Kabog; kerang dan tiram segar'],
          ['Bayawan (Negros Oriental)', 'Baye-baye (kue kelapa muda dan beras tumbuk)', 'Dijuluki Agricultural Capital of Negros Oriental dan pelopor pengelolaan sampah berkelanjutan. Festival Tawo-Tawo. Wisata: Bayawan Boulevard, Danau Balanan', 'Cebuano, Inggris', 'Baye-baye Bayawan; produk pertanian lokal'],
          ['Canlaon (Negros Oriental)', 'Sayuran dataran tinggi segar, kopi lokal', 'Kota tertinggi di Visayas di lereng Gunung Berapi Kanlaon, puncak tertinggi di Visayas. Festival Pasayaw. Wisata: Pohon Balete berusia lebih dari 1.300 tahun, Air Terjun Sudlon', 'Cebuano, Inggris', 'Kopi dataran tinggi; sayur segar Canlaon'],
          ['Dumaguete (Negros Oriental)', 'Silvanas (kue kering krim mentega dan kacang mete), Sans Rival, tempura jalanan', 'Dijuluki City of Gentle People dan kota pendidikan karena Silliman University, universitas Amerika tertua di Asia. Festival Buglasan. Wisata: Rizal Boulevard, Museum Antropologi Silliman, Belfry Tower', 'Cebuano, Inggris', 'Silvanas Dumaguete; Sans Rival'],
          ['Guihulngan (Negros Oriental)', 'Kinilaw na Tanigue, Suman', 'Kota pesisir utara Negros Oriental yang menghadap Pulau Cebu dengan tebing pantai curam. Festival Cara-Bell. Wisata: Air Terjun Binakayan, alun-alun Guihulngan', 'Cebuano, Inggris', 'Suman Guihulngan; hidangan laut segar'],
          ['Tanjay (Negros Oriental)', 'Budbud Tanjay dengan cokelat panas (sikwate)', 'Dijuluki City of Festivals; tradisi Sinulog de Tanjay (Moro-Moro) berlangsung lebih dari satu abad. Wisata: Gereja St. James the Greater, jembatan tua Tanjay', 'Cebuano, Inggris', 'Budbud Tanjay; sikwate (cokelat panas)'],
        ],
      },
      {
        t: 'Visayas Timur (Region VIII)', s: 'Ormoc, Baybay, Maasin, Borongan, Calbayog, Catbalogan',
        rows: [
          ['Ormoc (Leyte)', 'Nanas Queen Ormoc (salah satu nanas termanis di dunia), Cassava Cake', 'Independent Component City, dijuluki City of Beautiful People, dan pusat pembangkit listrik geotermal terbesar di Filipina. Festival Piña (nanas). Wisata: Taman Alam Danau Danao, Jembatan Puente de la Reina', 'Cebuano (Leyteño), Waray, Inggris', 'Nanas Queen Ormoc; Cassava Cake'],
          ['Baybay (Leyte)', 'Binagol, Salukara', 'Kota kedua terbesar di Provinsi Leyte dan rumah bagi Visayas State University dengan kampus pegunungan dan laut. Festival Binaybayon. Wisata: Visayas State University, Lintaon Peak (16.000 Blossoms)', 'Cebuano (Leyteño), Inggris', 'Binagol Baybay; suvenir kampus'],
          ['Maasin (Southern Leyte)', 'Suman sa Ibos, Lechon Maasin', 'Kota ziarah Katolik di ujung selatan Pulau Leyte dan gerbang ke lokasi menyelam Teluk Sogod. Festival Sakay-Sakay. Wisata: Monte Cueva Shrine (gereja di dalam gua di puncak bukit), Katedral Maasin', 'Cebuano (Leyteño), Inggris', 'Suman sa Ibos; lechon Maasin'],
          ['Borongan (Eastern Samar)', 'Kinilaw na Tanigue, hidangan berbasis ubi ungu', 'Dijuluki King City of the East, menghadap Samudra Pasifik dengan ombak selancar kelas dunia. Festival Padul-ong. Wisata: Pantai Baybay Boulevard (surfing), Pulau Divinubo', 'Waray, Cebuano, Inggris', 'Hidangan ubi ungu; suvenir selancar'],
          ['Calbayog (Samar)', 'Tinapa (ikan asap Calbayog), kerupuk tahong', 'Dijuluki City of Waterfalls di Visayas Timur karena puluhan air terjun alami di hutan hujan tropisnya. Festival Hadang. Wisata: Air Terjun Bangon-Bugtong, Air Terjun Tarangban, Katedral Sts. Peter and Paul', 'Waray (Samar-Leyte), Cebuano, Inggris', 'Tinapa Calbayog; kerupuk tahong'],
          ['Catbalogan (Samar)', 'Tamalos (tamales khas Samar dengan saus kacang), Queseo (keju putih susu kerbau)', 'Dijuluki City of Captivating Contests dan pusat perdagangan serta perikanan utama Pulau Samar. Festival Manaragat menghormati kekayaan laut Teluk Maqueda. Wisata: Taman Pieta, Pantai Buri Baras', 'Waray (Samar-Leyte), Inggris', 'Tamalos Catbalogan; Queseo susu kerbau'],
        ],
      },
      {
        t: 'Mindanao', s: 'Davao, Zamboanga, Siargao, Surigao City',
        rows: [
          ['Davao', 'Durian dan olahannya, Kinilaw, Satti, ', 'Festival Kadayawan, Gunung Apo, Taman Eden', 'Cebuano, Dabawenyo, Inggris', 'Dodol durian Davao, kopi Gunung Apo, keripik pisang lacatan'],
          ['Zamboanga', 'Satti, Curacha (ketiting raksasa), hidangan Tausug dan Melayu', 'Festival La Hermosa, Pasonanca, budaya Maranao & Tausug, benteng Real Nuestra Señora del Pilar', 'Chavacano, Tausug, Cebuano, Inggris', 'Kain T\'nalak, mutiara, anyaman tikar pandan'],
          ['Siargao', 'Kinilaw, hidangan laut segar, Buko juice', 'Ombak Cloud 9, laguna Sugba, pulau Naked Island', 'Cebuano, Inggris', 'Kerajinan kelapa, papan selancar mini, minyak kelapa'],
          ['Surigao City (Surigao del Norte)', 'Sayongsong, Gigaquit Rhum (minuman fermentasi nira kelapa)', 'Dijuluki City of Island Adventures dan pintu gerbang utama ke Siargao. Festival Bonok-Bonok Maradjaw Karadjaw, tarian syukur suku Mamanwa. Wisata: Pantai Kerikil Mabua, Gua Silop', 'Cebuano, Surigaonon, Inggris', 'Rhum Gigaquit; kerajinan kelapa Surigao'],
        ],
        note: 'Provinsi lain di Mindanao: Agusan, Basilan, Bukidnon, Davao de Oro, Cotabato, Dinagat Islands, Lanao del Norte, Maguindanao, Misamis, Sarangani, South Cotabato, Sultan Kudarat, Sulu, Surigao del Sur, Tawi-Tawi.',
      },
      {
        t: 'Bangsamoro (BARMM)', s: 'Cotabato City, Marawi, Lamitan, Basilan',
        rows: [
          ['Cotabato City', 'Pastil, Beef Rendang ala Mindanao, Pater', 'Pusat pemerintahan wilayah otonom Bangsamoro (BARMM) dan rumah bagi masjid terbesar di Filipina. Budaya Islam Maguindanao: kulintang, tenun inaul, tari singkil. Wisata: Masjid Sultan Haji Hassanal Bolkiah (Grand Mosque), Bukit Kutawato', 'Maguindanaon, Iranun, Inggris', 'Tenun inaul; Pastil Cotabato'],
          ['Marawi (Lanao del Sur)', 'Palapa (sambal pedas Maranao dengan daun bawang lokal sakurab), Piaparan (ayam masak kelapa parut dan kunyit), Dodol Maranao', 'Satu-satunya Islamic City di Filipina di tepi Danau Lanao, danau purba terbesar kedua di Filipina, beriklim pegunungan sejuk. Budaya Maranao: ukiran Okir, Sarimanok, epik Darangen warisan UNESCO. Wisata: Danau Lanao, Masjid Agung Marawi, Jembatan Agus', 'Maranao, Inggris', 'Dodol Maranao; ukiran Okir; kain tenun Maranao'],
          ['Lamitan (Basilan)', 'Panyalam (kue goreng manis mirip cucur), Tiyula Itum (sup daging sapi kuah hitam kelapa bakar)', 'Pusat tenun tradisional suku Yakan dengan motif geometris warna-warni paling rumit di Filipina. Festival Lami-Lamihan merayakan pernikahan adat Yakan. Wisata: Air Terjun Bulingan, Desa Tenun Yakan', 'Yakan, Chavacano, Tausug, Inggris', 'Kain tenun Yakan; Panyalam Lamitan'],
        ],
      },
      {
        t: 'Fakta daerah', s: 'Cebu, Bohol, Siargao, Camiguin',
        facts: [
          ['Manila', 'Ibu kota Filipina dan salah satu kota terpadat di dunia; Intramuros adalah kota bertembok era Spanyol.'],
          ['Quezon City', 'Kota dengan penduduk terbanyak di Filipina (sekitar 3 juta jiwa), lebih besar dari Kota Manila.'],
          ['Baguio', 'Dijuluki Kota Pinus; kota dataran tinggi sejuk sekitar 1.500 mdpl di Benguet, terkenal untuk stroberi.'],
          ['Vigan', 'Kota warisan dunia UNESCO dengan jalan berbatu dan rumah era kolonial Spanyol yang terjaga.'],
          ['Pampanga', 'Sering disebut ibu kota kuliner Filipina; Sisig berasal dari provinsi ini.'],
          ['Ifugao', 'Sawah teras Banaue dibangun sekitar 2.000 tahun lalu dan masuk warisan dunia UNESCO.'],
          ['Sagada', 'Terkenal dengan makam gantung pada tebing dan Gua Sumaguing.'],
          ['Batangas', 'Rumah Gunung Taal, gunung berapi aktif yang berada di pulau di dalam danau di dalam pulau.'],
          ['Albay', 'Gunung Mayon di Legazpi adalah gunung berapi paling aktif dan berbentuk kerucut paling sempurna di Filipina.'],
          ['Palawan', 'Provinsi terluas; Sungai Bawah Tanah Puerto Princesa adalah salah satu dari Tujuh Keajaiban Alam Dunia.'],
          ['El Nido', 'Pintu gerbang Laguna Bacuit dengan formasi karst dan laguna tersembunyi di Palawan utara.'],
          ['Coron', 'Terkenal untuk snorkeling dan menyelam di bangkai kapal Perang Dunia II di Teluk Coron.'],
          ['Cebu', 'Provinsi tertua di Filipina; tempat pendaratan bangsa Spanyol pada 1521.'],
          ['Iloilo', 'Pusat La Paz Batchoy dan Festival Dinagyang; kota tua dengan warisan Calle Real.'],
          ['Bohol', 'Chocolate Hills (lebih dari 1.200 bukit kerucut) dan habitat primata tarsius.'],
          ['Boracay', 'Pulau resor di Aklan dengan Pantai Putih sepanjang sekitar 4 km; pernah ditutup 6 bulan untuk rehabilitasi pada 2018.'],
          ['Siargao', 'Dijuluki ibu kota selancar Filipina; ombak Cloud 9.'],
          ['Camiguin', 'Pulau vulkanik dengan 7 gunung berapi di pulau seluas 238 km², terbanyak per kilometer persegi di dunia.'],
          ['Lanao del Sur', 'Danau Lanao, danau terbesar di Mindanao dan pusat budaya suku Maranao.'],
          ['Davao', 'Kota dengan luas administratif terbesar di Filipina; Gunung Apo (2.954 mdpl).'],
          ['Leyte', 'Lokasi pendaratan Jenderal MacArthur pada Perang Dunia II dan Jembatan San Juanico.'],
          ['Tabaco', 'Dijuluki Cutlery Capital of the Philippines karena industri pandai besi penghasil pisau, gunting, dan parang berkualitas tinggi.'],
          ['Iriga', 'Dijuluki City of Character di kaki Gunung Iriga; Danau Buhi di dekatnya adalah habitat sinarapan, ikan gobi komersial terkecil di dunia.'],
          ['Masbate City', 'Ibu kota peternakan sapi Filipina; Rodeo Masbateño adalah festival koboi tahunan terbesar di Asia.'],
          ['Sorsogon City', 'Kota paling selatan di Pulau Luzon dan pintu gerbang terdekat ke wisata berenang bersama hiu paus (butanding) di Donsol.'],
          ['Passi', 'Dijuluki Sweet City in the Heart of Panay karena perkebunan nanas dan tebu; satu-satunya kota di Provinsi Iloilo selain Iloilo City.'],
          ['Roxas City', 'Dijuluki Seafood Capital of the Philippines karena melimpahnya hasil laut, terutama kerang, kepiting, dan ikan.'],
          ['Silay', 'Dijuluki Paris of Negros karena lebih dari 30 rumah bangsawan bergaya kolonial dilestarikan sebagai museum.'],
          ['Talisay (Negros)', 'Rumah bagi The Ruins, reruntuhan rumah mewah bergaya Italia yang dijuluki Taj Mahal of Negros.'],
          ['Victorias', 'Lokasi pabrik penyulingan gula terintegrasi terbesar di dunia dan gereja dengan lukisan Angry Christ.'],
          ['Sagay', 'Memiliki Sagay Marine Reserve seluas 32.000 hektare yang melindungi terumbu karang dan kima raksasa.'],
          ['Tagbilaran', 'Ibu kota Provinsi Bohol dan pintu gerbang utama menuju Chocolate Hills serta tarsius.'],
          ['Carcar', 'Dijuluki Heritage City of Cebu dan Shoe Capital of the South karena bangunan kolonial dan industri sepatu kulit.'],
          ['Danao', 'Terkenal dengan industri perakitan senjata api tradisional (paltik) yang kini menjadi koperasi legal.'],
          ['Toledo', 'Rumah bagi tambang tembaga terbuka terbesar di Filipina sejak era 1950-an.'],
          ['Bais', 'Terkenal untuk menonton lumba-lumba dan paus liar di Selat Tañon serta Manjuyod Sandbar saat air surut.'],
          ['Dumaguete', 'Dijuluki City of Gentle People; Silliman University adalah universitas Amerika tertua di Asia.'],
          ['Canlaon', 'Kota tertinggi di Visayas di lereng Gunung Berapi Kanlaon, puncak tertinggi di Visayas.'],
          ['Ormoc', 'Independent Component City, dijuluki City of Beautiful People, dan pusat pembangkit listrik geotermal terbesar di Filipina.'],
          ['Borongan', 'Dijuluki King City of the East yang menghadap Samudra Pasifik dengan ombak selancar kelas dunia.'],
          ['Calbayog', 'Dijuluki City of Waterfalls di Visayas Timur karena puluhan air terjun alami di hutan hujan tropisnya.'],
          ['Maasin', 'Kota ziarah Katolik di ujung selatan Pulau Leyte dan gerbang menuju lokasi menyelam Teluk Sogod.'],
          ['Surigao City', 'Dijuluki City of Island Adventures dan pintu gerbang utama menuju pulau selancar legendaris Siargao.'],
          ['Cotabato City', 'Pusat pemerintahan BARMM dengan masjid terbesar di Filipina, Masjid Sultan Haji Hassanal Bolkiah.'],
          ['Marawi', 'Satu-satunya Islamic City di Filipina di tepi Danau Lanao, danau purba terbesar kedua di Filipina.'],
          ['Lamitan', 'Pusat tenun tradisional suku Yakan dengan motif geometris warna-warni paling rumit di Filipina.'],
        ],
      },
    ],
  },

  thailand: {
    fact: 'Satu-satunya negara di Asia Tenggara yang tidak pernah dijajah bangsa Eropa.',
    cityFact: 'Nama resmi Bangkok memegang rekor Guinness sebagai nama tempat terpanjang di dunia (168 huruf); warga menyebutnya Krung Thep Maha Nakhon.',
    lang: 'Bahasa Thai, dengan dialek utama Kam Mueang (utara), Isan (timur laut), dan Yawi/Melayu (selatan).',
    cur: { name: 'Baht', code: 'THB', sym: '฿', note: 'Semua pecahan uang bergambar Raja Thailand. Menghormati uang bergambar raja adalah aturan penting.' },
    groups: [
      {
        t: 'Wilayah Thailand', s: '6 wilayah',
        rows: [
          ['Thailand Tengah (Bangkok, Ayutthaya, Lopburi)', 'Pad Thai, Tom Yum Goong, Mango Sticky Rice', 'Songkran (perang air), Loy Krathong', 'Thai Tengah (standar)', 'Inhaler herbal Poy-Sian, sutra Jim Thompson, keripik durian'],
          ['Thailand Utara (Chiang Mai, Chiang Rai)', 'Khao Soi, Sai Ua (sosis herbal)', 'Yi Peng (pelepasan lampion langit)', 'Thai Utara (Kam Mueang)', 'Payung kertas Bo Sang, kerajinan perak, teh Oolong Doi Mae Salong'],
          ['Thailand Timur Laut / Isan (Khon Kaen, Udon Thani)', 'Som Tam, Larb, Gai Yang', 'Bun Bang Fai, Phi Ta Khon', 'Isan (kerabat bahasa Lao)', 'Sutra Mudmee, sosis asam Naem'],
          ['Thailand Timur (Pattaya, Chanthaburi)', 'Hidangan laut segar, Kuay Tiew Moo Liang', 'Festival Buah Chanthaburi, lomba kerbau Chonburi', 'Thai Tengah dan dialek timur', 'Batu permata Chanthaburi, buah kering, biskuit kelapa'],
          ['Thailand Barat (Kanchanaburi, Hua Hin)', 'Khao Chae (nasi rendam air melati dingin)', 'Festival Jembatan Sungai Kwai', 'Thai Tengah, Karen, Mon', 'Gula aren Phetchaburi, anyaman bambu'],
          ['Thailand Selatan (Phuket, Krabi, Hat Yai)', 'Massaman Curry, Gaeng Som, dim sum Hat Yai', 'Festival Vegetarian Phuket, wayang kulit Nang Talung', 'Thai Selatan (Pak Tai), Melayu Yawi', 'Kacang mete Phuket, ikan kering, kopi Oliang'],
        ],
      },
    ],
  },

  brunei: {
    fact: 'Monarki absolut yang memberi pendidikan dan layanan kesehatan gratis bagi warganya, berkat kekayaan minyak dan gas bumi.',
    cityFact: 'Di tengah Bandar Seri Begawan ada Kampong Ayer, pemukiman rumah panggung di atas air terbesar di dunia, dihuni lebih dari 1.000 tahun dan dijuluki Venice of the East.',
    lang: 'Bahasa Melayu (Melayu Brunei untuk percakapan, Melayu standar untuk resmi), ditambah Inggris dan dialek suku asli.',
    cur: { name: 'Dolar Brunei', code: 'BND', sym: 'B$', note: 'Currency Interchangeability Agreement dengan Singapura: Dolar Singapura diterima langsung di Brunei, dan sebaliknya.' },
    groups: [
      {
        t: 'Distrik', s: '4 daerah',
        rows: [
          ['Brunei-Muara (Bandar Seri Begawan)', 'Ambuyat, Nasi Katok, Kelupis', 'Hari Keputeraan Sultan, budaya Kampong Ayer', 'Melayu Brunei, Melayu standar, Inggris', 'Kain Jong Sarat, miniatur masjid, Kuih Sapit'],
          ['Belait (Kuala Belait, Seria)', 'Soto Brunei, ayam penyet, hidangan laut', 'Perayaan komunitas Melayu, Tionghoa, Iban', 'Melayu Brunei, Mandarin/Hakka, Inggris', 'Cenderamata industri minyak, kerupuk udang'],
          ['Tutong (Pekan Tutong)', 'Pulut Panggang, Wajid, Tapai', 'Adat suku Dusun dan Tutong (pesta menuai)', 'Tutong, Dusun, Melayu Brunei', 'Madu kelulut, anyaman bambu dan rotan'],
          ['Temburong (Bangar)', 'Udang galah Sungai Temburong, Wajid Temburong', 'Tradisi rumah panjang Iban dan Murut', 'Iban, Murut, Melayu Brunei', 'Wajid Temburong, kerajinan manik tradisional'],
        ],
        note: 'Temburong adalah eksklave, terpisah dari daratan utama Brunei, kini terhubung Jembatan Sultan Haji Omar Ali Saifuddien sepanjang 30 km (terpanjang di Asia Tenggara). Istana Nurul Iman di Brunei-Muara adalah istana terbesar di dunia dengan 1.788 kamar.',
      },
    ],
  },

  vietnam: {
    fact: 'Produsen biji kopi Robusta terbesar di dunia dan pengekspor kopi terbesar kedua setelah Brasil.',
    cityFact: 'Provinsi Quảng Bình punya Gua Sơn Đoòng, gua alam terbesar di dunia; volumenya cukup untuk gedung 40 lantai, lengkap dengan hutan dan sungai sendiri.',
    lang: 'Bahasa Vietnam dengan tiga dialek utama (Utara, Tengah, Selatan), ditambah bahasa etnis minoritas seperti Hmong dan Tay.',
    cur: { name: 'Dong', code: 'VND', sym: '₫', note: 'Nominal besar dari ₫1.000 sampai ₫500.000; uang kertasnya berbahan polimer tahan air.' },
    groups: [
      {
        t: 'Vietnam Utara', s: 'Hanoi, Haiphong, Quang Ninh, Bac Ninh',
        rows: [
          ['Hanoi', 'Phở Hà Nội, Bún Chả, Cà Phê Trứng (kopi telur)', 'Teater Boneka Air (Múa rối nước), Áo dài, kopi telur. Wisata: Danau Hoàn Kiếm, Mausoleum Ho Chi Minh, Hanoi Train Street, Old Quarter, Kuil Sastra', 'Dialek Utara, Hmong', 'Kopi Vietnam dan filter Phin, sutra Van Phuc, manisan O Mai'],
          ['Haiphong (Hải Phòng)', 'Bánh Đa Cua, Nem Cua Bể', 'Festival adu kerbau Đồ Sơn, opera Chèo. Wisata: Pulau Cát Bà, Teluk Lan Hạ, Gedung Opera Haiphong', 'Dialek Utara', 'Saus ikan Cat Hai, kerajinan nelayan'],
          ['Quang Ninh (Quảng Ninh)', 'Chả Mực Hạ Long, Sá Sùng', 'Festival Karnaval Hạ Long, tradisi maritim nelayan. Wisata: Teluk Hạ Long (Ha Long Bay), Gunung Yên Tử, Museum Quảng Ninh', 'Dialek Utara', 'Cumi kering, mutiara Ha Long'],
          ['Bac Ninh (Bắc Ninh)', 'Bánh Phu Thê, Chim Trời', 'Quan Họ Bắc Ninh (nyanyian berbalas pantun, UNESCO). Wisata: Kuil Đô (delapan raja Dinasti Lý), Desa Lukisan Rakyat Đông Hồ, Pagoda Phật Tích', 'Dialek Utara', 'Lukisan Đông Hồ, keramik Bat Trang'],
        ],
        note: 'Hanoi berusia lebih dari 1.000 tahun, dijuluki Kota Seribu Danau, dengan arsitektur kolonial Prancis dan Old Quarter. Haiphong adalah kota pelabuhan terbesar di utara dan gerbang ke Cát Bà. Quảng Ninh dan Bắc Ninh resmi menjadi kota yang dikelola pusat pada September 2026.',
      },
      {
        t: 'Vietnam Tengah', s: 'Hue, Da Nang',
        rows: [
          ['Hue (Huế)', 'Bún Bò Huế, Bánh Bèo, Cơm Hến', 'Nhã Nhạc (musik istana), Nón lá (topi kerucut berpuisi). Wisata: Kota Kekaisaran Huế (Imperial City), Makam Kaisar Khải Định, Pagoda Thiên Mụ', 'Dialek Tengah', 'Topi kerucut Huế, dupa Thuy Xuan'],
          ['Da Nang (Đà Nẵng)', 'Mì Quảng, Bánh Tráng Cuốn Thịt Heo', 'Pahat batu marmer, warisan Champa. Wisata: Jembatan Emas (Golden Bridge) di Bà Nà Hills, Pegunungan Marmer, Pantai Mỹ Khê, Jembatan Naga Sungai Hàn', 'Dialek Tengah', 'Ukiran marmer Non Nuoc, lentera'],
        ],
        note: 'Hue resmi menjadi kota yang dikelola pusat sejak Januari 2025; bekas ibu kota Dinasti Nguyễn (1802–1945) dengan benteng istana Warisan Dunia UNESCO. Da Nang dijuluki Kota Jembatan; Jembatan Naga menyemburkan api dan air setiap akhir pekan.',
      },
      {
        t: 'Vietnam Selatan', s: 'Ho Chi Minh City, Dong Nai, Can Tho',
        rows: [
          ['Ho Chi Minh City', 'Bánh Mì, Cơm Tấm, Phở Nam', 'Teater Cải lương, budaya kafe jalanan 24 jam. Wisata: Terowongan Củ Chi, Kantor Pos Pusat Saigon, Pasar Bến Thành', 'Dialek Selatan, Khmer', 'Kopi musang, permen kelapa Ben Tre'],
          ['Dong Nai (Đồng Nai)', 'Gỏi Cá Biên Hòa, Bưởi Tân Triều', 'Keramik Biên Hòa, tradisi Chơ Ro. Wisata: Taman Nasional Cát Tiên, Air Terjun Giang Điền, Cù Lao Phố, Bandara Internasional Long Thành', 'Dialek Selatan', 'Keramik Bien Hoa, jeruk bali Tan Trieu'],
          ['Can Tho (Cần Thơ)', 'Lẩu Mắm, Bánh Xèo', 'Đờn Ca Tài Tử (UNESCO), budaya perahu Mekong. Wisata: Pasar Terapung Cái Răng, Dermaga Ninh Kiều, Rumah Tua Bình Thủy', 'Dialek Selatan, Khmer', 'Saus ikan, buah Mekong'],
        ],
        note: 'Ho Chi Minh City, dulu bernama Saigon, diperluas pada Juli 2025 dengan menggabungkan Bình Dương dan Bà Rịa–Vũng Tàu. Đồng Nai resmi naik status menjadi kota yang dikelola pusat pada 2026. Cần Thơ adalah kota terbesar Delta Mekong, dijuluki Ibu Kota Wilayah Barat (Tây Đô).',
      },
      {
        t: 'Fakta provinsi & kota lain', s: 'Lao Cai, Ninh Binh, Ha Giang, Quang Nam, Khanh Hoa, Lam Dong, Kien Giang, Ba Ria - Vung Tau',
        facts: [
          ['Lao Cai', 'Sa Pa dan Gunung Fansipan (3.143 mdpl), puncak tertinggi Indochina. Wisata: Sa Pa, kereta Fansipan, desa Hmong.'],
          ['Ninh Binh', 'Dijuluki "Ha Long Bay di daratan"; sungai menembus gua di bawah tebing kapur. Wisata: Trang An, Tam Coc, Gua Mua.'],
          ['Ha Giang', 'Provinsi paling utara; jalur Ma Pi Leng dan budaya suku Hmong. Wisata: Gerbang Langit Quan Ba, Sungai Nho Que.'],
          ['Quang Binh', 'Gua Son Doong, gua terbesar di dunia dengan hutan dan cuaca sendiri. Wisata: Phong Nha, Gua Son Doong, bãi biển Nhật Lệ.'],
          ['Quang Nam', 'Kota kuno Hoi An dengan Festival Lentera dan candi My Son. Wisata: Kota Kuno Hoi An, Jembatan Jepang, My Son.'],
          ['Khanh Hoa', 'Nha Trang, pusat wisata pantai dan menyelam. Wisata: Pantai Nha Trang, VinWonders Hon Tre, Menara Cham Po Nagar.'],
          ['Lam Dong', 'Da Lat, kota pegunungan sejuk dijuluki "Kota Musim Semi Abadi". Wisata: Danau Xuan Huong, Thung Lung Tinh Yeu, Air terjun Datanla.'],
          ['Kien Giang', 'Pulau Phu Quoc, pulau terbesar Vietnam, terkenal saus ikan. Wisata: Pantai Sao, Grand World Phu Quoc, kebun lada.'],
          ['Ba Ria - Vung Tau', 'Pusat minyak dan gas lepas pantai; pantai akhir pekan dekat Saigon. Wisata: Pantai Vung Tau, Patung Cristo Vung Tau, Con Dao.'],
        ],
      },
    ],
  },  laos: {
    fact: 'Satu-satunya anggota ASEAN yang terkurung daratan; tidak punya wilayah laut maupun pantai.',
    cityFact: 'Seluruh pusat kota Luang Prabang adalah Warisan Dunia UNESCO karena perpaduan arsitektur Laos, kuil Buddha kuno, dan bangunan kolonial Prancis.',
    lang: 'Bahasa Lao (mirip bahasa Isan di Thailand), ditambah bahasa etnis minoritas seperti Hmong dan Khmu.',
    cur: { name: 'Kip', code: 'LAK', sym: '₭', note: 'Di kota wisata, Baht Thailand dan Dolar AS juga sering diterima, tetapi Kip tetap mata uang resmi.' },
    groups: [
      {
        t: 'Wilayah', s: '3 kawasan utama',
        rows: [
          ['Vientiane (ibu kota)', 'Larb, Khao Niaw (nasi ketan), Tam Mak Hoong', 'Boun That Luang, Pi Mai Lao (Tahun Baru/perang air)', 'Lao dialek Vientiane', 'Sutra Sinh, kopi Bolaven, perhiasan perak'],
          ['Luang Prabang (utara)', 'Or Lam, Kai Paen (rumput laut goreng wijen)', 'Tak Bat (sedekah pagi ratusan biksu)', 'Lao utara, Hmong, Khmu', 'Kertas Saa, syal tenun tangan, Kai Paen kemasan'],
          ['Champasak & Selatan (Pakse, Si Phan Don)', 'Ping Gai, Mok Pa (pepes ikan daun pisang)', 'Boun Wat Phou, balap perahu Sungai Mekong', 'Lao selatan', 'Kopi Dataran Tinggi Bolaven, anyaman bambu'],
        ],
      },
    ],
  },

  myanmar: {
    fact: 'Penghasil utama batu giok (jade) kualitas terbaik dan batu rubi kelas dunia.',
    cityFact: 'Ibu kota Naypyidaw punya jalan raya selebar 20 lajur yang sering lengang; luas kotanya lebih dari empat kali London. Bagan punya lebih dari 2.200 kuil dan pagoda di satu dataran.',
    lang: 'Bahasa Burma (Myanmar), ditambah bahasa etnis besar seperti Shan, Karen, Kachin, Mon, dan Rakhine.',
    cur: { name: 'Kyat', code: 'MMK', sym: 'K', note: 'Diucapkan "chat". Untuk hotel dan transaksi wisata, Dolar AS harus dalam kondisi fisik mulus (crisp notes).' },
    groups: [
      {
        t: 'Wilayah & negara bagian', s: '4 kawasan',
        rows: [
          ['Yangon & Naypyidaw (tengah-selatan)', 'Mohinga, Laphet Thoke (salad daun teh)', 'Thingyan (festival air), bedak Thanaka', 'Burma (Bamar)', 'Bedak Thanaka, daun teh acar, Longyi'],
          ['Mandalay & Bagan (tengah)', 'Mandalay Mee Shay, kari Burma', 'Festival Pagoda Ananda, wayang boneka', 'Burma', 'Lacquerware Bagan, payung kertas Pathein, lembaran emas'],
          ['Shan State (Danau Inle, Taunggyi)', 'Shan Noodles, Tofu Nway', 'Festival balon Taunggyi, dayung satu kaki suku Intha', 'Shan, Intha, Pa\'O', 'Lotus silk Inle, cerutu gulung tangan'],
          ['Kachin & Rakhine (utara & barat)', 'Rakhine Mont Di, Kachin Shat Jam', 'Festival Manaw suku Kachin', 'Kachin (Jingpho), Rakhine', 'Batu giok Kachin, tenun etnis'],
        ],
      },
    ],
  },

  kamboja: {
    fact: 'Satu-satunya negara di dunia yang menampilkan gambar bangunan (kompleks candi) di bendera nasionalnya.',
    cityFact: 'Siem Reap adalah lokasi Angkor Wat, monumen keagamaan terbesar di dunia; luas kompleksnya lebih dari 162 hektare.',
    lang: 'Bahasa Khmer, dengan alfabet sendiri yang berakar dari aksara Pallawa.',
    cur: { name: 'Riel', code: 'KHR', sym: '៛', note: 'Ekonomi dua mata uang: Riel untuk transaksi kecil dan kembalian, Dolar AS untuk harian, hotel, dan ATM.' },
    groups: [
      {
        t: 'Wilayah', s: '3 kawasan utama',
        rows: [
          ['Phnom Penh (ibu kota)', 'Fish Amok, Lok Lak', 'Bon Om Touk (Festival Air, lomba perahu naga)', 'Khmer', 'Krama (syal kotak-kotak), ukiran perak'],
          ['Siem Reap (utara)', 'Bai Sach Chrouk, Num Banh Chok', 'Tarian Apsara, Choul Chnam Thmey (Tahun Baru Khmer)', 'Khmer', 'Miniatur ukiran Angkor Wat, sutra emas Khmer'],
          ['Kampot, Kep & pesisir (selatan)', 'Kepiting lada hijau Kampot, Kuy Teav', 'Panen garam laut dan lada organik pesisir', 'Khmer', 'Lada Kampot, garam laut Kampot, gula aren palem'],
        ],
      },
    ],
  },

  timorleste: {
    fact: 'Negara termuda di Asia Tenggara (merdeka 2002) dan anggota termuda ASEAN; memakai Dolar AS sebagai mata uang resmi.',
    cityFact: 'Di ujung timur Teluk Dili berdiri patung Cristo Rei setinggi 27 meter, hadiah pemerintah Indonesia tahun 1996, salah satu patung Yesus tertinggi di dunia.',
    lang: 'Bahasa Tetun dan Portugis resmi; Indonesia dan Inggris berstatus bahasa kerja.',
    cur: { name: 'Dolar Amerika Serikat', code: 'USD', sym: 'US$', note: 'Dipakai penuh sejak 2000, disertai koin centavos lokal yang nilainya setara sen Dolar AS.' },
    groups: [
      {
        t: 'Munisipalitas', s: '6 kawasan utama',
        rows: [
          ['Dili (ibu kota)', "Ikan Sabuko, Batar Da'an", 'Tarian Tebe-Tebe dan Likurai, budaya Katolik Portugis', 'Tetun Dili, Portugis, Indonesia', 'Kain tenun Tais, miniatur Cristo Rei'],
          ['Ermera & Ainaro (pegunungan)', 'Tukir (daging panggang dalam bambu), Feijoada', 'Rumah adat suci Uma Lulik', 'Tetun Terik, Mambae', 'Kopi organik Timor, kain Tais pegunungan'],
          ['Baucau & Lautém (timur)', 'Tapai, ikan laut bakar, olahan kelapa', 'Festival panen laut Mechi', 'Makasae, Fataluku, Tetun', 'Anyaman daun lontar, ukiran kayu dan tanduk kerbau'],
          ['Oecusse (eksklave barat)', "Se'i daging, jagung bose", 'Upacara adat masyarakat Dawan (Atoni)', 'Baikeno (Uab Meto), Tetun', 'Tenun ikat Oecusse, madu hutan'],
        ],
        note: 'Munisipalitas lain: Aileu, Covalima, Liquiçá, Manatuto, Manufahi, Viqueque. Gunung Tatamailau (2.986 mdpl) adalah titik tertinggi. Oecusse adalah tempat pendaratan pertama bangsa Portugis di Timor pada 1515.',
      },
    ],
  },
};

const CURRENCY = [
  ['indonesia', 'Rupiah', 'IDR', 'Rp', 'Uang kertas Rp1.000–Rp100.000 dan koin; QRIS sudah terhubung dengan Malaysia, Thailand, dan Singapura.'],
  ['malaysia', 'Ringgit Malaysia', 'MYR', 'RM', 'Namanya berarti "bergerigi", merujuk tepi koin perak Spanyol zaman dulu.'],
  ['singapura', 'Dolar Singapura', 'SGD', 'S$', 'Nilai tukar terkuat di ASEAN; dipatok 1:1 dengan Dolar Brunei.'],
  ['thailand', 'Baht', 'THB', '฿', 'Semua pecahan bergambar Raja Thailand; menghormati uang bergambar raja adalah aturan penting.'],
  ['filipina', 'Peso Filipina', 'PHP', '₱', 'Satu-satunya negara Asia yang memakai istilah Peso karena sejarah kolonial Spanyol.'],
  ['brunei', 'Dolar Brunei', 'BND', 'B$', 'Currency Interchangeability Agreement dengan Singapura: kedua mata uang bisa dipakai di kedua negara.'],
  ['vietnam', 'Dong', 'VND', '₫', 'Nominal besar ₫1.000–₫500.000; uang kertas berbahan polimer tahan air.'],
  ['laos', 'Kip', 'LAK', '₭', 'Baht Thailand dan Dolar AS sering diterima di kota wisata, tetapi Kip tetap resmi.'],
  ['myanmar', 'Kyat', 'MMK', 'K', 'Diucapkan "chat"; Dolar AS harus mulus (crisp notes) untuk hotel dan transaksi wisata.'],
  ['kamboja', 'Riel', 'KHR', '៛', 'Dua mata uang: Riel untuk kembalian, Dolar AS untuk transaksi harian dan ATM.'],
  ['timorleste', 'Dolar Amerika Serikat', 'USD', 'US$', 'Resmi sejak 2000, ditambah koin centavos lokal setara sen Dolar AS.'],
];

const CURRENCY_FACTS = [
  'Dolar Singapura (SGD) dan Dolar Brunei (BND) punya nilai tukar tertinggi di ASEAN.',
  'Dong Vietnam (VND) dan Kip Laos (LAK) punya angka nominal terbesar per unit.',
  'Indonesia, Malaysia, Thailand, dan Singapura sudah menghubungkan QR nasional: QRIS, DuitNow, PromptPay, PayNow.',
  'Karena itu wisatawan bisa membayar dengan aplikasi bank negaranya tanpa menukar uang tunai.',
];

/* ============================================================
   PENERJEMAH OFFLINE — Indonesia, Inggris, dan bahasa ASEAN
   Kamus frasa & kata untuk perjalanan. Jalan tanpa internet.
   ============================================================ */
const TR_LANGS = {
  id:  { name: 'Indonesia', flag: '🇮🇩', speech: 'id-ID', sep: ' ' },
  en:  { name: 'Inggris', flag: '🇬🇧', speech: 'en-GB', sep: ' ' },
  th:  { name: 'Thai', flag: '🇹🇭', speech: 'th-TH', sep: ' ' },
  vi:  { name: 'Vietnam', flag: '🇻🇳', speech: 'vi-VN', sep: ' ' },
  ms:  { name: 'Melayu', flag: '🇲🇾', speech: 'ms-MY', sep: ' ' },
  fil: { name: 'Filipino', flag: '🇵🇭', speech: 'fil-PH', sep: ' ' },
  km:  { name: 'Khmer', flag: '🇰🇭', speech: 'km-KH', sep: ' ' },
  lo:  { name: 'Lao', flag: '🇱🇦', speech: 'lo-LA', sep: ' ' },
  my:  { name: 'Burma', flag: '🇲🇲', speech: 'my-MM', sep: ' ' },
  pt:  { name: 'Portugis', flag: '🇹🇱', speech: 'pt-PT', sep: ' ' },
};

const TR_PHRASES = [
  { id: 'Di mana toilet?', en: 'Where is the restroom?', th: 'ห้องน้ำอยู่ที่ไหน', vi: 'Nhà vệ sinh ở đâu?', ms: 'Di mana tandas?', fil: 'Nasaan ang banyo?', km: 'តើបង្គន់នៅឯណា?', lo: 'ຫ້ອງນ້ຳຢູ່ໃສ?', my: 'အိမ်သာဘယ်မှာလဲ။', pt: 'Onde fica a casa de banho?' },
  { id: 'Berapa harganya?', en: 'How much is it?', th: 'ราคาเท่าไหร่', vi: 'Cái này bao nhiêu tiền?', ms: 'Berapa harganya?', fil: 'Magkano ito?', km: 'តម្លៃប៉ុន្មាន?', lo: 'ລາຄາເທົ່າໃດ?', my: 'ဘယ်လောက်လဲ။', pt: 'Quanto custa?' },
  { id: 'Tolong, saya butuh bantuan', en: 'Please, I need help', th: 'ช่วยฉันด้วย', vi: 'Làm ơn giúp tôi', ms: 'Tolong bantu saya', fil: 'Tulong, kailangan ko ng tulong', km: 'សូមជួយខ្ញុំ', lo: 'ກະລຸນາຊ່ວຍຂ້ອຍ', my: 'ကူညီပေးပါ', pt: 'Por favor, preciso de ajuda' },
  { id: 'Saya mau ke bandara', en: 'I want to go to the airport', th: 'ฉันอยากไปสนามบิน', vi: 'Tôi muốn đi sân bay', ms: 'Saya mahu ke lapangan terbang', fil: 'Gusto kong pumunta sa paliparan', km: 'ខ្ញុំចង់ទៅអាកាសយានដ្ឋាន', lo: 'ຂ້ອຍຢາກໄປສະໜາມບິນ', my: 'လေဆိပ်ကိုသွားချင်ပါတယ်', pt: 'Quero ir para o aeroporto' },
  { id: 'Terima kasih banyak', en: 'Thank you very much', th: 'ขอบคุณมาก', vi: 'Cảm ơn nhiều', ms: 'Terima kasih banyak', fil: 'Maraming salamat', km: 'អរគុណច្រើន', lo: 'ຂອບໃຈຫຼາຍ', my: 'ကျေးဇူးအများကြီးတင်ပါတယ်', pt: 'Muito obrigado' },
  { id: 'Halo, selamat datang!', en: 'Hello, welcome!', th: 'สวัสดี ยินดีต้อนรับ', vi: 'Xin chào, chào mừng!', ms: 'Helo, selamat datang!', fil: 'Kumusta, maligayang pagdating!', km: 'សួស្តី សូមស្វាគមន៍!', lo: 'ສະບາຍດີ ຍິນດີຕ້ອນຮັບ!', my: 'မင်္ဂလာပါ ကြိုဆိုပါတယ်။', pt: 'Olá, bem-vindo!' },
  { id: 'Saya tidak mengerti', en: 'I do not understand', th: 'ฉันไม่เข้าใจ', vi: 'Tôi không hiểu', ms: 'Saya tidak faham', fil: 'Hindi ko naiintindihan', km: 'ខ្ញុំមិនយល់ទេ', lo: 'ຂ້ອຍບໍ່ເຂົ້າໃຈ', my: 'ကျွန်တော်နားမလည်ပါဘူး', pt: 'Não entendo' },
  { id: 'Sampai jumpa lagi', en: 'See you again', th: 'แล้วเจอกันใหม่', vi: 'Hẹn gặp lại', ms: 'Jumpa lagi', fil: 'Hanggang sa muli', km: 'ជួបគ្នាពេលក្រោយ', lo: 'ພົບກັນໃໝ່', my: 'နောက်မှတွေ့မယ်', pt: 'Até breve' },
  { id: 'Selamat pagi', en: 'Good morning', th: 'อรุณสวัสดิ์', vi: 'Chào buổi sáng', ms: 'Selamat pagi', fil: 'Magandang umaga', km: 'អរុណសួស្តី', lo: 'ສະບາຍດີຕອນເຊົ້າ', my: 'မင်္ဂလာနံနက်ခင်းပါ', pt: 'Bom dia' },
  { id: 'Selamat malam', en: 'Good night', th: 'ราตรีสวัสดิ์', vi: 'Chúc ngủ ngon', ms: 'Selamat malam', fil: 'Magandang gabi', km: 'រាត្រីសួស្តី', lo: 'ຝັນດີ', my: 'ကောင်းသောညပါ', pt: 'Boa noite' },
  { id: 'Apa kabar?', en: 'How are you?', th: 'สบายดีไหม', vi: 'Bạn có khỏe không?', ms: 'Apa khabar?', fil: 'Kumusta ka?', km: 'សុខសប្បាយទេ?', lo: 'ສະບາຍດີບໍ່?', my: 'နေကောင်းလား။', pt: 'Como vai você?' },
  { id: 'Sama-sama', en: "You're welcome", th: 'ด้วยความยินดี', vi: 'Không có gì', ms: 'Sama-sama', fil: 'Walang anuman', km: 'មិនបាច់អីទេ', lo: 'ບໍ່ເປັນຫຍັງ', my: 'ရပါတယ်', pt: 'De nada' },
];

const TR_WORDS = [
  { id: 'ya', en: 'yes', th: 'ใช่', vi: 'Vâng', ms: 'Ya', fil: 'Oo', km: 'បាទ', lo: 'ແມ່ນ', my: 'ဟုတ်ကဲ့', pt: 'Sim' },
  { id: 'tidak', en: 'no', th: 'ไม่ใช่', vi: 'Không', ms: 'Tidak', fil: 'Hindi', km: 'ទេ', lo: 'ບໍ່', my: 'မဟုတ်ဘူး', pt: 'Não' },
  { id: 'air', en: 'water', th: 'น้ำ', vi: 'Nước', ms: 'Air', fil: 'Tubig', km: 'ទឹក', lo: 'ນ້ຳ', my: 'ရေ', pt: 'Água' },
  { id: 'enak', en: 'delicious', th: 'อร่อย', vi: 'Ngon', ms: 'Sedap', fil: 'Masarap', km: 'ឆ្ងាញ់', lo: 'ແຊບ', my: 'အရသာရှိတယ်', pt: 'Delicioso' },
  { id: 'murah', en: 'cheap', th: 'ถูก', vi: 'Rẻ', ms: 'Murah', fil: 'Mura', km: 'ថោក', lo: 'ຖືກ', my: 'ဈေးနည်း', pt: 'Barato' },
  { id: 'mahal', en: 'expensive', th: 'แพง', vi: 'Đắt', ms: 'Mahal', fil: 'Mahal', km: 'ថ្លៃ', lo: 'ແພງ', my: 'ဈေးကြီး', pt: 'Caro' },
  { id: 'makan', en: 'eat', th: 'กิน', vi: 'Ăn', ms: 'Makan', fil: 'Kumain', km: 'ញ៉ាំ', lo: 'ກິນ', my: 'စား', pt: 'Comer' },
  { id: 'minum', en: 'drink', th: 'ดื่ม', vi: 'Uống', ms: 'Minum', fil: 'Uminom', km: 'ផឹក', lo: 'ດື່ມ', my: 'သောက်', pt: 'Beber' },
  { id: 'hotel', en: 'hotel', th: 'โรงแรม', vi: 'Khách sạn', ms: 'Hotel', fil: 'Hotel', km: 'សណ្ឋាគារ', lo: 'ໂຮງແຮມ', my: 'ဟိုတယ်', pt: 'Hotel' },
  { id: 'bandara', en: 'airport', th: 'สนามบิน', vi: 'Sân bay', ms: 'Lapangan terbang', fil: 'Paliparan', km: 'អាកាសយានដ្ឋាន', lo: 'ສະໜາມບິນ', my: 'လေဆိပ်', pt: 'Aeroporto' },
  { id: 'pantai', en: 'beach', th: 'หาดทราย', vi: 'Bãi biển', ms: 'Pantai', fil: 'Dalampasigan', km: 'ឆ្នេរ', lo: 'ຫາດຊາຍ', my: 'ကမ်းခြေ', pt: 'Praia' },
  { id: 'pasar', en: 'market', th: 'ตลาด', vi: 'Chợ', ms: 'Pasar', fil: 'Palengke', km: 'ផ្សារ', lo: 'ຕະຫຼາດ', my: 'ဈေး', pt: 'Mercado' },
  { id: 'uang', en: 'money', th: 'เงิน', vi: 'Tiền', ms: 'Wang', fil: 'Pera', km: 'លុយ', lo: 'ເງິນ', my: 'ပိုက်ဆံ', pt: 'Dinheiro' },
  { id: 'makanan', en: 'food', th: 'อาหาร', vi: 'Đồ ăn', ms: 'Makanan', fil: 'Pagkain', km: 'អាហារ', lo: 'ອາຫານ', my: 'အစားအသောက်', pt: 'Comida' },
  { id: 'teman', en: 'friend', th: 'เพื่อน', vi: 'Bạn', ms: 'Kawan', fil: 'Kaibigan', km: 'មិត្ត', lo: 'ເພື່ອນ', my: 'သူငယ်ချင်း', pt: 'Amigo' },
  { id: 'indah', en: 'beautiful', th: 'สวย', vi: 'Đẹp', ms: 'Cantik', fil: 'Maganda', km: 'ស្អាត', lo: 'ງາມ', my: 'လှတယ်', pt: 'Bonito' },
  { id: 'maaf', en: 'sorry', th: 'ขอโทษ', vi: 'Xin lỗi', ms: 'Maaf', fil: 'Pasensya na', km: 'សូមទោស', lo: 'ຂໍໂທດ', my: 'တောင်းပန်ပါတယ်', pt: 'Desculpe' },
  { id: 'toilet', en: 'toilet', th: 'ห้องน้ำ', vi: 'Nhà vệ sinh', ms: 'Tandas', fil: 'Banyo', km: 'បង្គន់', lo: 'ຫ້ອງນ້ຳ', my: 'အိမ်သာ', pt: 'Casa de banho' },
  { id: 'bantuan', en: 'help', th: 'ความช่วยเหลือ', vi: 'Giúp đỡ', ms: 'Bantuan', fil: 'Tulong', km: 'ជំនួយ', lo: 'ຊ່ວຍເຫຼືອ', my: 'အကူအညီ', pt: 'Ajuda' },
  { id: 'tolong', en: 'please', th: 'กรุณา', vi: 'Làm ơn', ms: 'Tolong', fil: 'Pakiusap', km: 'សូម', lo: 'ກະລຸນາ', my: 'ကျေးဇူးပြု', pt: 'Por favor' },
  { id: 'pagi', en: 'morning', th: 'เช้า', vi: 'Buổi sáng', ms: 'Pagi', fil: 'Umaga', km: 'ព្រឹក', lo: 'ຕອນເຊົ້າ', my: 'မနက်', pt: 'Manhã' },
  { id: 'malam', en: 'night', th: 'กลางคืน', vi: 'Buổi tối', ms: 'Malam', fil: 'Gabi', km: 'យប់', lo: 'ຕອນແລງ', my: 'ည', pt: 'Noite' },
  { id: 'saya', en: 'i', th: 'ฉัน', vi: 'Tôi', ms: 'Saya', fil: 'Ako', km: 'ខ្ញុំ', lo: 'ຂ້ອຍ', my: 'ကျွန်တော်', pt: 'Eu' },
  { id: 'mau', en: 'want', th: 'อยาก', vi: 'Muốn', ms: 'Mahu', fil: 'Gusto', km: 'ចង់', lo: 'ຢາກ', my: 'ချင်', pt: 'Quero' },
  { id: 'pergi', en: 'go', th: 'ไป', vi: 'Đi', ms: 'Pergi', fil: 'Pumunta', km: 'ទៅ', lo: 'ໄປ', my: 'သွား', pt: 'Ir' },
  { id: 'berapa', en: 'how much', th: 'เท่าไหร่', vi: 'Bao nhiêu', ms: 'Berapa', fil: 'Magkano', km: 'ប៉ុន្មាន', lo: 'ເທົ່າໃດ', my: 'ဘယ်လောက်', pt: 'Quanto' },
  { id: 'di mana', en: 'where', th: 'ที่ไหน', vi: 'Ở đâu', ms: 'Di mana', fil: 'Saan', km: 'ឯណា', lo: 'ໃສ', my: 'ဘယ်မှာ', pt: 'Onde' },
  { id: 'ini', en: 'this', th: 'นี่', vi: 'Này', ms: 'Ini', fil: 'Ito', km: 'នេះ', lo: 'ນີ້', my: 'ဒါ', pt: 'Isto' },
  { id: 'ke', en: 'to', th: 'ไปยัง', vi: 'Đến', ms: 'Ke', fil: 'Sa', km: 'ទៅ', lo: 'ໄປ', my: 'သို့', pt: 'Para' },
  { id: 'banyak', en: 'very', th: 'มาก', vi: 'Nhiều', ms: 'Sangat', fil: 'Maraming', km: 'ច្រើន', lo: 'ຫຼາຍ', my: 'အများကြီး', pt: 'Muito' },
  { id: 'terima kasih', en: 'thank you', th: 'ขอบคุณ', vi: 'Cảm ơn', ms: 'Terima kasih', fil: 'Salamat', km: 'អរគុណ', lo: 'ຂອບໃຈ', my: 'ကျေးဇူးတင်ပါတယ်', pt: 'Obrigado' },
  { id: 'selamat datang', en: 'welcome', th: 'ยินดีต้อนรับ', vi: 'Chào mừng', ms: 'Selamat datang', fil: 'Maligayang pagdating', km: 'សូមស្វាគមន៍', lo: 'ຍິນດີຕ້ອນຮັບ', my: 'ကြိုဆိုပါတယ်', pt: 'Bem-vindo' },
  { id: 'halo', en: 'hello', th: 'สวัสดี', vi: 'Xin chào', ms: 'Helo', fil: 'Kumusta', km: 'សួស្តី', lo: 'ສະບາຍດີ', my: 'မင်္ဂလာပါ', pt: 'Olá' },
  { id: 'selamat', en: 'good', th: 'ดี', vi: 'Tốt', ms: 'Selamat', fil: 'Mabuti', km: 'ល្អ', lo: 'ດີ', my: 'ကောင်း', pt: 'Bom' },
];
