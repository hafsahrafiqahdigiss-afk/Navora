export type Country = {
  key: string;
  name: string;
  flag: string;
  city: string;
  popCity: string;
  tag: string;
  img: string;
  about: string;
  lat: number;
  lng: number;
  temp: number;
  tz: string;
  tzLabel: string;
  wxLat: number;
  wxLng: number;
};

// Data disamakan dengan aplikasi Hafshah (Navora-Asean): nama, tagline,
// kota, suhu, zona waktu, dan koordinat peta.
export const COUNTRIES: Country[] = [
  {
    key: "thailand",
    name: "Thailand",
    flag: "🇹🇭",
    city: "Bangkok",
    popCity: "Bangkok",
    tag: "Nagara Seribu Pagoda",
    img: "/img/hero.jpg",
    about:
      "Thailand adalah negara di Asia Tenggara yang terkenal dengan budaya yang kaya, wisata alam yang indah, dan kulinernya yang lezat.",
    lat: 15.87,
    lng: 100.99,
    temp: 32,
    tz: "Asia/Bangkok",
    tzLabel: "GMT+7",
    wxLat: 13.75,
    wxLng: 100.5,
  },
  {
    key: "indonesia",
    name: "Indonesia",
    flag: "🇮🇩",
    city: "Jakarta",
    popCity: "Bali",
    tag: "Negeri Seribu Pulau",
    img: "/img/indonesia.jpg",
    about:
      "Indonesia adalah negara kepulauan terbesar di dunia, dengan lebih dari 17.000 pulau, budaya yang beragam, dan pantai tropis yang memukau.",
    lat: -2.5,
    lng: 118.0,
    temp: 31,
    tz: "Asia/Jakarta",
    tzLabel: "GMT+7",
    wxLat: -8.65,
    wxLng: 115.22,
  },
  {
    key: "vietnam",
    name: "Vietnam",
    flag: "🇻🇳",
    city: "Hanoi",
    popCity: "Ho Chi Minh City",
    tag: "Pesona Indochina",
    img: "/img/vietnam.jpg",
    about:
      "Vietnam memadukan kota tua yang tenang, sawah bertingkat, dan kuliner jalanan yang terkenal. Cocok untuk perjalanan budaya dan alam.",
    lat: 16.05,
    lng: 107.4,
    temp: 30,
    tz: "Asia/Ho_Chi_Minh",
    tzLabel: "GMT+7",
    wxLat: 10.78,
    wxLng: 106.7,
  },
  {
    key: "malaysia",
    name: "Malaysia",
    flag: "🇲🇾",
    city: "Kuala Lumpur",
    popCity: "Kuala Lumpur",
    tag: "Negeri Jiran Penuh Warna",
    img: "/img/malaysia.jpg",
    about:
      "Malaysia menawarkan menara kota yang megah, hutan hujan tua, dan pantai di kedua sisi semenanjung. Mudah dijangkau dari Indonesia.",
    lat: 4.2,
    lng: 102.0,
    temp: 31,
    tz: "Asia/Kuala_Lumpur",
    tzLabel: "GMT+8",
    wxLat: 3.14,
    wxLng: 101.69,
  },
  {
    key: "singapura",
    name: "Singapura",
    flag: "🇸🇬",
    city: "Singapura",
    popCity: "Singapura",
    tag: "Kota Taman Modern",
    img: "/img/singapura.jpg",
    about:
      "Singapura adalah kota taman yang rapi, dengan transportasi mudah, taman ikonik, dan pusat kuliner yang lengkap sepanjang hari.",
    lat: 1.35,
    lng: 103.82,
    temp: 30,
    tz: "Asia/Singapore",
    tzLabel: "GMT+8",
    wxLat: 1.29,
    wxLng: 103.85,
  },
  {
    key: "filipina",
    name: "Filipina",
    flag: "🇵🇭",
    city: "Manila",
    popCity: "Cebu",
    tag: "Tujuh Ribu Pulau",
    img: "/img/filipina.jpg",
    about:
      "Filipina punya lebih dari 7.000 pulau, air laut yang jernih, dan pantai yang cocok untuk menyelam serta bersantai.",
    lat: 12.88,
    lng: 121.77,
    temp: 32,
    tz: "Asia/Manila",
    tzLabel: "GMT+8",
    wxLat: 14.6,
    wxLng: 120.98,
  },
  {
    key: "kamboja",
    name: "Kamboja",
    flag: "🇰🇭",
    city: "Phnom Penh",
    popCity: "Siem Reap",
    tag: "Kuil Angkor yang Megah",
    img: "/img/kamboja.jpg",
    about:
      "Kamboja terkenal dengan kompleks Angkor Wat, warisan dunia yang megah, dan sungai Mekong yang membelah negeri.",
    lat: 12.57,
    lng: 104.99,
    temp: 33,
    tz: "Asia/Phnom_Penh",
    tzLabel: "GMT+7",
    wxLat: 13.36,
    wxLng: 103.86,
  },
  {
    key: "laos",
    name: "Laos",
    flag: "🇱🇦",
    city: "Vientiane",
    popCity: "Luang Prabang",
    tag: "Negeri Sejuta Gajah",
    img: "/img/laos.jpg",
    about:
      "Laos adalah negeri tenang di sepanjang Mekong, dengan kuil emas, air terjun, dan pegunungan hijau yang masih alami.",
    lat: 17.97,
    lng: 102.6,
    temp: 28,
    tz: "Asia/Vientiane",
    tzLabel: "GMT+7",
    wxLat: 19.89,
    wxLng: 102.14,
  },
  {
    key: "myanmar",
    name: "Myanmar",
    flag: "🇲🇲",
    city: "Naypyidaw",
    popCity: "Yangon",
    tag: "Tanah Pagoda Emas",
    img: "/img/myanmar.jpg",
    about:
      "Myanmar punya ribuan pagoda, danau yang tenang, dan matahari terbit keemasan yang menjadi buruan para fotografer.",
    lat: 21.9,
    lng: 95.96,
    temp: 31,
    tz: "Asia/Yangon",
    tzLabel: "GMT+6:30",
    wxLat: 16.8,
    wxLng: 96.15,
  },
  {
    key: "brunei",
    name: "Brunei",
    flag: "🇧🇳",
    city: "Bandar Seri Begawan",
    popCity: "Bandar Seri Begawan",
    tag: "Kerajaan Damai",
    img: "/img/brunei.jpg",
    about:
      "Brunei adalah kerajaan kecil yang damai, dengan masjid megah, hutan hujan, dan desa air yang khas.",
    lat: 4.53,
    lng: 114.72,
    temp: 30,
    tz: "Asia/Brunei",
    tzLabel: "GMT+8",
    wxLat: 4.89,
    wxLng: 114.94,
  },
  {
    key: "timorleste",
    name: "Timor-Leste",
    flag: "🇹🇱",
    city: "Dili",
    popCity: "Dili",
    tag: "Permata Nusa Tenggara",
    img: "/img/timorleste.jpg",
    about:
      "Timor-Leste adalah negara muda di timur Nusa Tenggara, dengan pantai jernih, pegunungan hijau, dan budaya yang kuat.",
    lat: -8.55,
    lng: 125.57,
    temp: 30,
    tz: "Asia/Dili",
    tzLabel: "GMT+9",
    wxLat: -8.56,
    wxLng: 125.56,
  },
];

export function countryByKey(key: string) {
  return COUNTRIES.find((c) => c.key === key);
}
