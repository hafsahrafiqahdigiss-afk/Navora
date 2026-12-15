"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import NavoraMap, { type FriendPin } from "@/components/NavoraMap";
import FriendsPanel from "@/components/FriendsPanel";
import AdminPanel from "@/components/AdminGate";
import { useLiveWeather, weatherIcon, type Weather } from "@/lib/weather";
import { COUNTRIES, countryByKey, type Country } from "@/lib/countries";

type Journal = {
  id: number;
  country: string;
  title: string;
  body: string;
  created_at: string;
};

type GuideEntry = { id: number; country_key: string; section: string; title: string; body: string; photo_url: string | null };

type Checkpoint = { id: number; label: string; done: number };

type TabId = "peta" | "eksplorasi" | "jurnal" | "checkpoint" | "profil";

const TABS: Array<{ id: TabId; label: string; icon: string }> = [
  { id: "peta", label: "Peta", icon: "📍" },
  { id: "eksplorasi", label: "Eksplorasi", icon: "🧭" },
  { id: "jurnal", label: "Jurnal", icon: "📖" },
  { id: "checkpoint", label: "Checkpoint", icon: "🛡️" },
  { id: "profil", label: "Profil", icon: "👤" },
];

function Icon({ children }: { children: string }) {
  return <span className="text-lg leading-none" aria-hidden>{children}</span>;
}

export default function DashboardTabs({
  userName,
  userEmail,
  journal,
  checkpoints,
  members,
  guideEntries,
}: {
  userName: string;
  userEmail: string;
  journal: Journal[];
  checkpoints: Checkpoint[];
  members: number;
  guideEntries: GuideEntry[];
}) {
  const [tab, setTab] = useState<TabId>("peta");
  const [selectedKey, setSelectedKey] = useState("thailand");
  const [chip, setChip] = useState<"semua" | "negara" | "terdekat">("semua");
  const [query, setQuery] = useState("");
  const [friends, setFriends] = useState<FriendPin[]>([]);
  const [myPos, setMyPos] = useState<{ lat: number; lng: number } | null>(null);
  const [focus, setFocus] = useState<{ lat: number; lng: number; key: number } | null>(null);
  const [clock, setClock] = useState("--:--");
  const [featIdx, setFeatIdx] = useState(0);
  const [layer, setLayer] = useState<"std" | "topo">("std");
  const [adminOpen, setAdminOpen] = useState(false);
  const weather = useLiveWeather();
  const locateFn = useRef<((id: number) => void) | null>(null);
  const featTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const taps = useRef<number[]>([]);

  const secretTap = () => {
    const now = Date.now();
    taps.current = taps.current.filter((t) => now - t <= 3500);
    taps.current.push(now);
    if (taps.current.length >= 7) { taps.current = []; setAdminOpen(true); }
  };
  const tempOf = (c: Country) => weather[c.key]?.temp ?? c.temp;
  const wxOf = (c: Country) => weather[c.key];

  const selected = countryByKey(selectedKey) ?? COUNTRIES[0];

  useEffect(() => {
    const tick = () => {
      try {
        setClock(
          new Intl.DateTimeFormat("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: selected.tz,
          }).format(new Date()),
        );
      } catch {
        setClock(new Date().toTimeString().slice(0, 5));
      }
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [selected]);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#tab-", "") as TabId;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    featTimer.current = setInterval(() => setFeatIdx((i) => (i + 1) % COUNTRIES.length), 4500);
    return () => {
      if (featTimer.current) clearInterval(featTimer.current);
    };
  }, []);

  const visibleCountries = useMemo(() => {
    let list = COUNTRIES;
    if (chip === "negara") list = list.slice(0, 1);
    if (chip === "terdekat" && myPos) {
      list = [...list].sort((a, b) => {
        const da = (a.lat - myPos.lat) ** 2 + (a.lng - myPos.lng) ** 2;
        const db = (b.lat - myPos.lat) ** 2 + (b.lng - myPos.lng) ** 2;
        return da - db;
      });
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.tag.toLowerCase().includes(q) ||
          c.popCity.toLowerCase().includes(q),
      );
    }
    return list;
  }, [chip, myPos, query]);

  const handleSelect = (key: string) => setSelectedKey(key);

  const handleLocateFriend = (f: { id: number; name: string; lat: number | null; lng: number | null }) => {
    if (f.lat == null || f.lng == null) return;
    setTab("peta");
    setFocus({ lat: f.lat, lng: f.lng, key: Date.now() });
  };

  const visited = new Set(journal.map((j) => j.country)).size;
  const doneCount = checkpoints.filter((c) => c.done).length;
  const feature = COUNTRIES[featIdx] ?? COUNTRIES[0];

  return (
    <div>
      {/* ===== PETA ===== */}
      {tab === "peta" && (
        <div id="tab-peta" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Peta ASEAN</p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-teal-deep">
                Halo, {userName.split(" ")[0]}.
              </h1>
              <p className="mt-1 max-w-xl text-sm text-muted">
                Ketuk pin bendera untuk melihat negara. Teman satu rombongan yang menyalakan GPS akan
                muncul sebagai pin oranye.
              </p>
            </div>
            <div className="card flex items-center gap-2 px-4 py-2.5 text-sm">
              <span aria-hidden>🕐</span>
              <b className="text-teal-deep">{clock}</b>
              <span className="text-xs text-muted">{selected.name} · Lokal</span>
            </div>
          </div>

          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input pl-11"
              placeholder="Cari negara, kota, atau destinasi…"
              aria-label="Cari negara atau kota"
            />
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden>⌕</span>
            {query.trim() && visibleCountries.length > 0 && (
              <div className="card absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden">
                {visibleCountries.slice(0, 6).map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-teal-soft"
                    onClick={() => {
                      setSelectedKey(c.key);
                      setFocus({ lat: c.lat, lng: c.lng, key: Date.now() });
                      setQuery("");
                    }}
                  >
                    <span>{c.flag}</span>
                    <span className="font-medium text-ink">{c.name}</span>
                    <span className="ml-auto text-xs text-muted">{c.city}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter peta">
            {(
              [
                ["semua", "Semua"],
                ["negara", "Negara"],
                ["terdekat", "Terdekat dari saya"],
              ] as Array<[typeof chip, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={chip === id}
                onClick={() => setChip(id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  chip === id
                    ? "bg-teal text-white shadow"
                    : "border border-ink/10 bg-white text-ink hover:border-teal/40"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="card relative h-[clamp(300px,52vh,460px)] overflow-hidden p-0">
            <NavoraMap
              countries={chip === "semua" ? COUNTRIES : visibleCountries}
              friends={friends}
              myPos={myPos}
              focus={focus}
              layer={layer}
              weather={weather}
              onSelectCountry={handleSelect}
            />
            <div className="absolute right-3 top-3 z-[500] flex flex-col gap-2">
              <button type="button" onClick={() => setLayer(layer === "std" ? "topo" : "std")} aria-label="Ganti lapisan peta" title={layer === "std" ? "Peta topografi" : "Peta jalan"} className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-lg">
                🗺️
              </button>
              <button type="button" onClick={() => myPos && setFocus({ lat: myPos.lat, lng: myPos.lng, key: Date.now() })} aria-label="Ke lokasi saya" title="Ke lokasi saya" className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-lg">
                ◎
              </button>
            </div>
            <span className="absolute bottom-2 left-2 z-[500] rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-teal-deep shadow">{layer === "std" ? "Peta jalan" : "Peta topografi"}</span>
          </div>

          <button
            type="button"
            className="card flex w-full items-center gap-4 p-3 text-left"
            onClick={() => setTab("eksplorasi")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.img} alt={selected.name} className="h-16 w-16 rounded-2xl object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-serif text-xl font-semibold text-teal-deep">
                {selected.flag} {selected.name}
              </span>
              <span className="block truncate text-sm text-muted">{selected.tag} · {selected.city}</span>
              <span className="block text-xs text-muted">🕐 {clock} · {selected.tzLabel} · {tempOf(selected)}°C {wxOf(selected) ? weatherIcon(wxOf(selected)!.code) : ""}</span>
            </span>
            <span className="text-orange-2" aria-hidden>›</span>
          </button>

          <div id="tab-teman">
            <FriendsPanel
              onMyPosition={setMyPos}
              onFriends={(fs) =>
                setFriends(
                  fs
                    .filter((f) => f.lat != null && f.lng != null)
                    .map((f) => ({ id: f.id, name: f.name, lat: f.lat as number, lng: f.lng as number, updated_at: f.updated_at })),
                )
              }
              onLocateFriend={handleLocateFriend}
              registerLocate={(fn) => {
                locateFn.current = fn;
              }}
            />
          </div>
        </div>
      )}

      {/* ===== EKSPLORASI ===== */}
      {tab === "eksplorasi" && (
        <div id="tab-eksplorasi" className="space-y-6">
          <div>
            <p className="eyebrow">Eksplorasi</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-teal-deep">Jelajahi ASEAN</h2>
          </div>

          <button
            type="button"
            className="card relative block w-full overflow-hidden text-left"
            onClick={() => {
              setSelectedKey(feature.key);
              setTab("peta");
            }}
          >
            <div className="relative h-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={feature.img} alt={`${feature.city}, ${feature.name}`} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur">Populer minggu ini</span>
                <h3 className="mt-2 font-serif text-3xl font-semibold">{feature.city}, {feature.name}</h3>
                <p className="text-sm text-white/85">{feature.tag} · {tempOf(feature)}°C {weather[feature.key] ? weatherIcon(weather[feature.key].code) : ""}</p>
                <div className="mt-3 flex gap-1.5">
                  {COUNTRIES.map((c, i) => (
                    <span key={c.key} className={`h-1.5 rounded-full transition-all ${i === featIdx ? "w-6 bg-orange" : "w-1.5 bg-white/50"}`} />
                  ))}
                </div>
              </div>
            </div>
          </button>
          <p className="-mt-3 text-center text-[11px] text-muted">Foto berganti otomatis ke negara lain.</p>

          <div>
            <div className="mb-3 flex items-end justify-between">
              <h3 className="font-serif text-xl font-semibold text-teal-deep">Waktu di ASEAN</h3>
              <span className="text-xs text-muted">Waktu setempat</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {COUNTRIES.map((c) => (
                <WorldClock key={c.key} country={c} weather={weather[c.key]} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-end justify-between">
              <h3 className="font-serif text-xl font-semibold text-teal-deep">Destinasi Pilihan</h3>
              <span className="text-xs text-muted">{COUNTRIES.length} negara</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COUNTRIES.map((c) => (
                <CountryCard key={c.key} country={c} weather={weather[c.key]} onOpen={() => { setSelectedKey(c.key); setTab("peta"); }} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-end justify-between">
              <h3 className="font-serif text-xl font-semibold text-teal-deep">Kota Populer</h3>
              <span className="text-xs text-muted">Cuaca cerah</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {COUNTRIES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className="card w-36 shrink-0 overflow-hidden text-left"
                  onClick={() => { setSelectedKey(c.key); setTab("peta"); }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.popCity} className="h-24 w-full object-cover" />
                  <span className="block px-3 py-2">
                    <span className="block truncate text-sm font-semibold text-teal-deep">{c.popCity}</span>
                    <span className="block truncate text-xs text-muted">{c.flag} {c.name} · {tempOf(c)}°C</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {guideEntries.length > 0 && (
            <div>
              <div className="mb-3 flex items-end justify-between">
                <h3 className="font-serif text-xl font-semibold text-teal-deep">Isi ASEAN dari Admin</h3>
                <span className="text-xs text-muted">{guideEntries.length} isi</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {guideEntries.map((g) => {
                  const c = countryByKey(g.country_key);
                  return (
                    <article key={g.id} className="card overflow-hidden">
                      {g.photo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={g.photo_url} alt={g.title} className="h-36 w-full object-cover" />
                      ) : c ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.img} alt={c.name} className="h-36 w-full object-cover" />
                      ) : null}
                      <div className="p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-2">{c ? `${c.flag} ${c.name}` : g.country_key} · {g.section === "food" ? "Makanan khas" : "Tradisi"}</p>
                        <h4 className="mt-1 font-serif text-lg font-semibold text-teal-deep">{g.title}</h4>
                        {g.body && <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-muted">{g.body}</p>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===== JURNAL ===== */}
      {tab === "jurnal" && (
        <div id="tab-jurnal" className="space-y-5">
          <div>
            <p className="eyebrow">Jurnal traveler</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-teal-deep">NAVORA Journal</h2>
            <p className="mt-1 text-sm text-muted">Real Stories, Real Destinations.</p>
          </div>

          <form action="/api/travel" method="post" className="card space-y-3 p-5">
            <input type="hidden" name="intent" value="journal-add" />
            <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
              <div>
                <label htmlFor="title" className="mb-1 block text-xs text-muted">Judul cerita</label>
                <input id="title" name="title" className="input" placeholder="Sunset di Wat Arun" required />
              </div>
              <div>
                <label htmlFor="country" className="mb-1 block text-xs text-muted">Negara</label>
                <select id="country" name="country" className="input" defaultValue="thailand">
                  {COUNTRIES.map((c) => (
                    <option key={c.key} value={c.key}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="body" className="mb-1 block text-xs text-muted">Cerita singkat</label>
              <textarea id="body" name="body" rows={3} className="input resize-none" placeholder="Apa yang Anda alami di sana?" />
            </div>
            <button type="submit" className="btn-primary w-full">Unggah ke jurnal</button>
          </form>

          {journal.length === 0 ? (
            <p className="card px-5 py-10 text-center text-sm text-muted">Belum ada cerita. Tulis jurnal pertama Anda di atas.</p>
          ) : (
            <ul className="space-y-4">
              {journal.map((j) => {
                const c = countryByKey(j.country);
                return (
                  <li key={j.id} className="card overflow-hidden">
                    {c && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.img} alt={c.name} className="h-36 w-full object-cover" />
                    )}
                    <div className="flex items-start justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-2">{c ? `${c.flag} ${c.name}` : j.country}</p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-teal-deep">{j.title}</h3>
                        {j.body && <p className="mt-1.5 text-sm leading-relaxed text-muted">{j.body}</p>}
                        <p className="mt-2 text-[11px] text-muted/80">{j.created_at} UTC</p>
                      </div>
                      <form action="/api/travel" method="post">
                        <input type="hidden" name="intent" value="journal-delete" />
                        <input type="hidden" name="id" value={j.id} />
                        <button type="submit" className="rounded-full border border-ink/10 px-3 py-1 text-[11px] text-muted hover:border-orange/40 hover:text-orange-2">Hapus</button>
                      </form>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* ===== CHECKPOINT ===== */}
      {tab === "checkpoint" && (
        <div id="tab-checkpoint" className="space-y-5">
          <div>
            <p className="eyebrow">Checkpoint</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-teal-deep">Travel Notes</h2>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden>🇹🇭</span>
              <div className="flex-1">
                <h3 className="font-serif text-xl font-semibold text-teal-deep">Trip ke Thailand</h3>
                <p className="text-sm text-muted">{visited}/{COUNTRIES.length} negara di jurnal · {members} traveler terdaftar</p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-teal-soft">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal to-orange"
                style={{ width: `${checkpoints.length ? Math.round((doneCount / checkpoints.length) * 100) : 0}%` }}
              />
            </div>
            <p className="mt-2 text-right text-xs font-semibold text-teal-deep">
              {checkpoints.length ? Math.round((doneCount / checkpoints.length) * 100) : 0}% · {doneCount}/{checkpoints.length} selesai
            </p>

            <ul className="mt-4 divide-y divide-ink/10">
              {checkpoints.length === 0 && <li className="py-6 text-center text-sm text-muted">Belum ada checkpoint.</li>}
              {checkpoints.map((cp) => (
                <li key={cp.id} className="flex items-center gap-3 py-3">
                  <form action="/api/travel" method="post">
                    <input type="hidden" name="intent" value="checkpoint-toggle" />
                    <input type="hidden" name="id" value={cp.id} />
                    <button
                      type="submit"
                      aria-label={cp.done ? "Tandai belum selesai" : "Tandai selesai"}
                      className={`grid h-6 w-6 place-items-center rounded-full border text-xs transition ${cp.done ? "border-teal bg-teal text-white" : "border-ink/20 text-transparent hover:border-teal"}`}
                    >
                      ✓
                    </button>
                  </form>
                  <span className={`flex-1 text-sm ${cp.done ? "text-muted line-through" : "text-ink"}`}>{cp.label}</span>
                  <form action="/api/travel" method="post">
                    <input type="hidden" name="intent" value="checkpoint-delete" />
                    <input type="hidden" name="id" value={cp.id} />
                    <button type="submit" aria-label="Hapus checkpoint" className="px-1 text-xs text-muted hover:text-orange-2">✕</button>
                  </form>
                </li>
              ))}
            </ul>

            <form action="/api/travel" method="post" className="mt-4 flex gap-2">
              <input type="hidden" name="intent" value="checkpoint-add" />
              <input id="label" name="label" className="input" placeholder="Tambah checkpoint, mis. Pesan tiket pesawat" required aria-label="Tambah checkpoint" />
              <button type="submit" className="btn-teal shrink-0">Tambah</button>
            </form>
          </div>

          <p className="text-center text-xs text-muted">Centang selesai kalau persiapan sudah beres. Semua tersimpan di akun Anda.</p>
        </div>
      )}

      {/* ===== PROFIL ===== */}
      {tab === "profil" && (
        <div id="tab-profil" className="space-y-5">
          <div className="card overflow-hidden bg-teal-deep text-white">
            <div className="p-6">
              <p className="eyebrow text-white/70">Pengaturan</p>
              <div className="mt-4 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/hero.jpg" alt={userName} className="h-16 w-16 rounded-full object-cover ring-2 ring-white/40" />
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-2xl font-semibold">{userName}</h2>
                  <p className="truncate text-sm text-white/80">{userEmail}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/10 px-2 py-3">
                  <p className="font-serif text-xl font-semibold">{visited}/{COUNTRIES.length}</p>
                  <p className="text-[11px] text-white/70">Negara di jurnal</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-2 py-3">
                  <p className="font-serif text-xl font-semibold">{journal.length}</p>
                  <p className="text-[11px] text-white/70">Cerita jurnal</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-2 py-3">
                  <p className="font-serif text-xl font-semibold">{members}</p>
                  <p className="text-[11px] text-white/70">Traveler</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card divide-y divide-ink/10 px-5">
            <div className="flex items-center gap-3 py-4">
              <span aria-hidden>🔒</span>
              <span className="flex-1 text-sm text-ink">Akun &amp; Keamanan</span>
              <span className="text-xs text-muted">{userEmail}</span>
            </div>
            <button type="button" className="flex w-full items-center gap-3 py-4 text-left" onClick={() => setTab("peta")}>
              <span aria-hidden>📍</span>
              <span className="flex-1 text-sm text-ink">Lokasi GPS &amp; Cari Teman</span>
              <span className="text-muted" aria-hidden>›</span>
            </button>
            <div className="flex items-center gap-3 py-4">
              <span aria-hidden>ℹ️</span>
              <span className="flex-1 text-sm text-ink">Tentang NAVORA</span>
              <span className="text-xs text-muted">v1.0</span>
            </div>
          </div>

          <form action="/api/auth/logout" method="post">
            <button type="submit" className="btn-ghost w-full border-red-300/50 text-red-600">Keluar dari Akun</button>
          </form>
          <p className="text-center text-xs text-muted">NAVORA v1.0 — Travel with Confidence</p>
          <p className="text-center text-[11px] text-muted/70">Ketuk bintang logo di layar awal 7 kali untuk panel admin.</p>
        </div>
      )}

      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />

      {/* ===== Tab bar bawah (gaya Hafshah) ===== */}
      <nav
        className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-ink/10 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:max-w-6xl"
        aria-label="Menu utama"
      >
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2">
          <button type="button" onClick={secretTap} aria-label="NAVORA" className="pointer-events-auto text-orange/70">
            <svg viewBox="0 0 64 64" className="h-6 w-6 drop-shadow" aria-hidden><polygon points="32,2 34.5,26 44.5,19.5 38,29.5 62,32 38,34.5 44.5,44.5 34.5,38 32,62 29.5,38 19.5,44.5 26,34.5 2,32 26,29.5 19.5,19.5 29.5,26" fill="currentColor" /></svg>
          </button>
        </div>
        <div className="grid grid-cols-5">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setTab(t.id);
                  window.history.replaceState(null, "", `#tab-${t.id}`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${active ? "text-teal" : "text-muted hover:text-teal-deep"}`}
              >
                <Icon>{t.icon}</Icon>
                <span>{t.label}</span>
                {active && <span className="h-1 w-6 rounded-full bg-orange" />}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function WorldClock({ country, weather }: { country: Country; weather?: Weather }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: country.tz }).format(new Date()),
        );
      } catch {
        setTime("--:--");
      }
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [country]);
  return (
    <div className="card px-4 py-3">
      <p className="text-xs text-muted">
        <span aria-hidden>{country.flag} </span>
        {country.name} <span className="text-muted/70">{country.tzLabel}</span>
      </p>
      <p className="mt-0.5 font-serif text-xl font-semibold text-teal-deep">{time}</p>
      <p className="text-[11px] text-muted">{country.city} · {weather?.temp ?? country.temp}°C {weather ? weatherIcon(weather.code) : ""}</p>
    </div>
  );
}

function CountryCard({ country, weather, onOpen }: { country: Country; weather?: Weather; onOpen: () => void }) {
  return (
    <article className="card overflow-hidden">
      <button type="button" className="block w-full text-left" onClick={onOpen}>
        <div className="relative h-36">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={country.img} alt={country.name} className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-lg leading-none shadow-sm">{country.flag}</span>
        </div>
        <div className="p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-teal-deep">{country.name}</h3>
            <span className="text-[11px] text-muted">{country.city}</span>
          </div>
          <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-2">{country.tag}</p>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{country.about}</p>
          <p className="mt-2 text-xs font-semibold text-orange-2">Lihat di peta →</p>
          <p className="mt-1 text-[11px] text-muted">{weather ? `${weatherIcon(weather.code)} Cuaca live · ${weather.temp ?? country.temp}°C` : `${country.temp}°C`}</p>
        </div>
      </button>
    </article>
  );
}
