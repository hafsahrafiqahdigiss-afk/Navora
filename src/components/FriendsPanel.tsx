"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Candidate = {
  id: number;
  name: string;
  email: string;
  sharing: number;
  lat: number | null;
  lng: number | null;
  updated_at: string | null;
  friend_status: "none" | "pending_out" | "pending_in" | "accepted";
};

type Friend = {
  id: number;
  name: string;
  email: string;
  lat: number | null;
  lng: number | null;
  updated_at: string | null;
};

type Incoming = { id: number; name: string; email: string };

type Mine = { lat: number | null; lng: number | null; sharing: number; updated_at: string | null };

type Props = {
  onMyPosition: (pos: { lat: number; lng: number } | null) => void;
  onFriends: (friends: Friend[]) => void;
  onLocateFriend: (f: Friend) => void;
  registerLocate: (fn: (id: number) => void) => void;
};

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "?"
  );
}

export default function FriendsPanel({ onMyPosition, onFriends, onLocateFriend, registerLocate }: Props) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Candidate[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [incoming, setIncoming] = useState<Incoming[]>([]);
  const [mine, setMine] = useState<Mine>({ lat: null, lng: null, sharing: 0, updated_at: null });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const watchId = useRef<number | null>(null);
  const sharingRef = useRef(false);
  const friendsRef = useRef<Friend[]>([]);
  const loadSeq = useRef(0);
  const lastSent = useRef(0);
  const lastPos = useRef<{ lat: number; lng: number } | null>(null);
  const sending = useRef(false);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const qRef = useRef("");
  const mountedRef = useRef(true);

  const load = useCallback(async (query: string) => {
    const seq = ++loadSeq.current;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch(`/api/friends?q=${encodeURIComponent(query)}`, { cache: "no-store", signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok || seq !== loadSeq.current) return;
      const data = (await res.json()) as {
        results: Candidate[];
        friends: Friend[];
        incoming: Incoming[];
        mine: Mine;
      };
      setResults(data.results ?? []);
      setFriends(data.friends ?? []);
      friendsRef.current = data.friends ?? [];
      onFriends(data.friends ?? []);
      setIncoming(data.incoming ?? []);
      setMine(data.mine);
      sharingRef.current = data.mine?.sharing === 1;
      if (data.mine?.sharing === 1 && data.mine.lat != null && data.mine.lng != null) {
        onMyPosition({ lat: data.mine.lat, lng: data.mine.lng });
      }
    } catch {
      /* jaringan sibuk; coba lagi nanti */
    }
  }, [onFriends, onMyPosition]);

  useEffect(() => { mountedRef.current = true; return () => { mountedRef.current = false; }; }, []);

  // Pencarian: jangan kirim tiap ketikan. Tunggu 450ms, lalu kirim sekali.
  // Polling teman: tiap 30 detik, dan berhenti kalau tab tidak terlihat.
  useEffect(() => {
    qRef.current = q;
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => load(q), 450);
    return () => { if (searchTimer.current) clearTimeout(searchTimer.current); };
  }, [q, load]);

  useEffect(() => {
    const tick = () => { if (!document.hidden && mountedRef.current) load(qRef.current); };
    const t = setInterval(tick, 30000);
    const onVis = () => { if (!document.hidden) tick(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", onVis);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("focus", onVis); };
  }, [load]);

  const locateById = useCallback(
    (id: number) => {
      const f = friendsRef.current.find((x) => x.id === id);
      if (f) onLocateFriend(f);
    },
    [onLocateFriend],
  );

  useEffect(() => {
    registerLocate(locateById);
  }, [locateById, registerLocate]);

  const stopWatch = () => {
    if (watchId.current != null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
  };

  const startWatch = () => {
    if (!("geolocation" in navigator)) {
      setMsg("HP/browser ini tidak mendukung GPS.");
      return;
    }
    if (watchId.current != null) return;
    watchId.current = navigator.geolocation.watchPosition(
      async (pos) => {
        if (!sharingRef.current || sending.current) return;
        const { latitude, longitude } = pos.coords;
        onMyPosition({ lat: latitude, lng: longitude });
        const now = Date.now();
        const moved = lastPos.current ? Math.abs(lastPos.current.lat - latitude) + Math.abs(lastPos.current.lng - longitude) : 999;
        // Kirim ke server paling cepat tiap 12 detik, dan hanya bila posisi berubah cukup.
        if (now - lastSent.current < 12000 && moved < 0.0005) return;
        lastSent.current = now;
        lastPos.current = { lat: latitude, lng: longitude };
        sending.current = true;
        try {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 10000);
          await fetch("/api/friends", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "location", lat: latitude, lng: longitude }),
            signal: ctrl.signal,
          });
          clearTimeout(t);
        } catch {
          /* abaikan, posisi berikutnya akan dicoba lagi */
        } finally { sending.current = false; }
      },
      () => setMsg("GPS ditolak. Izinkan lokasi di browser agar teman bisa melihat Anda."),
      { enableHighAccuracy: true, maximumAge: 8000, timeout: 20000 },
    );
  };

  useEffect(() => {
    if (mine.sharing === 1) startWatch();
    return stopWatch;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mine.sharing === 1]);

  async function act(body: Record<string, unknown>, info: string) {
    setBusy(true);
    setMsg("");
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      clearTimeout(t);
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal. Coba lagi.");
      setMsg(info);
      await load(q);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Gagal. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  const toggleSharing = async (next: boolean) => {
    sharingRef.current = next;
    if (next) {
      setMsg("GPS dinyalakan. Menunggu posisi Anda…");
      startWatch();
    } else {
      stopWatch();
      onMyPosition(null);
    }
    await act({ action: "sharing", sharing: next }, next ? "GPS menyala. Teman bisa melihat lokasi Anda." : "GPS dimatikan. Lokasi Anda tidak dibagikan lagi.");
  };

  const sharingOn = mine.sharing === 1;

  return (
    <section className="card p-5" aria-label="Cari teman">
      <p className="eyebrow">Cari teman</p>
      <h2 className="mt-1 font-serif text-2xl font-semibold text-teal-deep">Teman satu rombongan</h2>
      <p className="mt-1 text-sm text-muted">
        Cari akun teman dari nama atau email. Setelah berteman, Anda bisa melihat posisi GPS teman di peta
        kalau teman menyalakan GPS-nya.
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-cream px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-teal-deep">Bagikan lokasi GPS saya</p>
          <p className="text-xs text-muted">
            {sharingOn ? "Menyala — teman bisa melihat posisi Anda di peta." : "Mati — tidak ada teman yang bisa melihat posisi Anda."}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={sharingOn}
          disabled={busy}
          onClick={() => toggleSharing(!sharingOn)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition ${sharingOn ? "bg-teal" : "bg-ink/20"} ${busy ? "opacity-50" : ""}`}
        >
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${sharingOn ? "left-6" : "left-1"}`} />
        </button>
      </div>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          load(q);
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="input"
          placeholder="Cari nama atau email teman…"
          autoComplete="off"
          aria-label="Cari teman"
        />
        <button type="submit" className="btn-teal shrink-0">Cari</button>
      </form>

      {msg && (
        <p role="status" className="mt-3 rounded-xl border border-teal/15 bg-teal-soft px-3 py-2 text-xs text-teal-deep">
          {msg}
        </p>
      )}

      {incoming.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-teal-deep">Permintaan teman masuk</h3>
          <ul className="mt-2 space-y-2">
            {incoming.map((r) => (
              <li key={r.id} className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white px-3 py-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-xs font-bold text-white">{initials(r.name)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{r.name}</span>
                  <span className="block truncate text-xs text-muted">{r.email}</span>
                </span>
                <button type="button" disabled={busy} onClick={() => act({ action: "accept", otherId: r.id }, `${r.name} sekarang teman Anda.`)} className="btn-primary px-3.5 py-1.5 text-xs">
                  Terima
                </button>
                <button type="button" disabled={busy} onClick={() => act({ action: "decline", otherId: r.id }, "Permintaan ditolak.")} className="btn-ghost px-3.5 py-1.5 text-xs">
                  Tolak
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {q.trim().length >= 2 && (
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-teal-deep">Hasil pencarian</h3>
          {results.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Tidak ada akun yang cocok. Pastikan teman sudah daftar dengan nama/email itu.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {results.map((r) => (
                <li key={r.id} className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white px-3 py-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-orange text-xs font-bold text-white">{initials(r.name)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{r.name}</span>
                    <span className="block truncate text-xs text-muted">{r.email}</span>
                  </span>
                  {r.friend_status === "accepted" && (
                    <span className="rounded-full bg-teal-soft px-2.5 py-1 text-[11px] font-semibold text-teal-deep">Teman ✓</span>
                  )}
                  {r.friend_status === "pending_out" && (
                    <span className="rounded-full bg-cream-2 px-2.5 py-1 text-[11px] font-semibold text-muted">Menunggu balasan</span>
                  )}
                  {r.friend_status === "pending_in" && (
                    <button type="button" disabled={busy} onClick={() => act({ action: "accept", otherId: r.id }, `${r.name} sekarang teman Anda.`)} className="btn-primary px-3.5 py-1.5 text-xs">
                      Terima
                    </button>
                  )}
                  {r.friend_status === "none" && (
                    <button type="button" disabled={busy} onClick={() => act({ action: "add", otherId: r.id }, `Permintaan terkirim ke ${r.name}.`)} className="btn-teal px-3.5 py-1.5 text-xs">
                      Tambah teman
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="mt-5">
        <h3 className="text-sm font-semibold text-teal-deep">Teman saya</h3>
        {friends.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Belum ada teman. Cari akun teman di atas, lalu kirim permintaan.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {friends.map((f) => {
              const hasLoc = f.lat != null && f.lng != null;
              return (
                <li key={f.id} className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white px-3 py-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-xs font-bold text-white">{initials(f.name)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{f.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {hasLoc ? `GPS menyala${f.updated_at ? ` · ${f.updated_at.replace("T", " ").slice(0, 16)}` : ""}` : "GPS mati / belum ada posisi"}
                    </span>
                  </span>
                  {hasLoc && (
                    <button type="button" onClick={() => onLocateFriend(f)} className="btn-primary px-3.5 py-1.5 text-xs">
                      Lihat di peta
                    </button>
                  )}
                  <button type="button" disabled={busy} onClick={() => act({ action: "remove", otherId: f.id }, `${f.name} dihapus dari teman.`)} className="px-2 text-xs text-muted hover:text-orange-2" aria-label={`Hapus ${f.name}`}>
                    Hapus
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
