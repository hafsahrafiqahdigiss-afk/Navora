"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTRIES } from "@/lib/countries";

type Entry = { id: number; country_key: string; section: string; title: string; body: string; photo_url: string | null; created_at: string };
type Post = { id: number; country: string; title: string; body: string; created_at: string; user_name: string; user_email: string };

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <polygon points="32,2 34.5,26 44.5,19.5 38,29.5 62,32 38,34.5 44.5,44.5 34.5,38 32,62 29.5,38 19.5,44.5 26,34.5 2,32 26,29.5 19.5,19.5 29.5,26" fill="currentColor" />
    </svg>
  );
}

// Pintu admin tersembunyi, sama seperti aplikasi Hafshah:
// ketuk bintang logo 7 kali cepat (jendela 3,5 detik).
export function SecretStar({ onOpen, className = "", starClass = "h-9 w-9" }: { onOpen: () => void; className?: string; starClass?: string }) {
  const taps = useRef<number[]>([]);
  const tap = () => {
    const now = Date.now();
    taps.current = taps.current.filter((t) => now - t <= 3500);
    taps.current.push(now);
    if (taps.current.length >= 7) {
      taps.current = [];
      onOpen();
    }
  };
  return (
    <button type="button" onClick={tap} aria-label="NAVORA" className={`grid place-items-center ${className}`}>
      <Star className={starClass} />
    </button>
  );
}

export default function AdminPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"isi" | "jurnal">("isi");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [countryKey, setCountryKey] = useState("thailand");
  const [section, setSection] = useState("food");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [forbidden, setForbidden] = useState(false);

  async function load() {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch("/api/admin", { cache: "no-store", signal: ctrl.signal });
      clearTimeout(t);
      if (res.status === 403 || res.status === 401) { setForbidden(true); setMsg(res.status === 401 ? "Masuk dengan akun admin dulu." : ""); return; }
      if (!res.ok) { setMsg("Gagal memuat panel admin."); return; }
      const data = (await res.json()) as { entries: Entry[]; posts: Post[] };
      setEntries(data.entries ?? []);
      setPosts(data.posts ?? []);
      setForbidden(false);
    } catch {
      setMsg("Jaringan sibuk. Coba lagi.");
    }
  }

  useEffect(() => {
    if (open) { setMsg(""); load(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function act(payload: Record<string, unknown>, info: string) {
    setBusy(true);
    setMsg("");
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      clearTimeout(t);
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal.");
      setMsg(info);
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Gagal. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  function onPhoto(f: File | undefined) {
    if (!f) { setPhoto(null); return; }
    if (f.size > 10 * 1024 * 1024) { setMsg("Foto terlalu besar. Maksimal 10 MB."); return; }
    const r = new FileReader();
    r.onload = () => setPhoto(typeof r.result === "string" ? r.result : null);
    r.readAsDataURL(f);
  }

  if (!open) return null;

  const countryName = (k: string) => COUNTRIES.find((c) => c.key === k)?.name ?? k;

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#0f1b1a] text-[#eae5db]" role="dialog" aria-modal="true" aria-label="NAVORA Admin">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[#0f1b1a]/95 px-5 py-4 backdrop-blur">
        <p className="font-serif text-lg font-semibold">NAVORA <span className="text-sm text-[#8fd0c7]">Admin</span></p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={load} disabled={busy} className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs">Muat ulang</button>
          <button type="button" onClick={onClose} aria-label="Tutup" className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-sm">✕</button>
        </div>
      </div>

      <div className="mx-auto grid max-w-lg gap-4 px-5 pb-10">
        {forbidden ? (
          <div className="rounded-3xl border border-white/10 bg-[#16221f] p-5">
            <h3 className="font-serif text-xl font-semibold">Bukan admin</h3>
            <p className="mt-1 text-sm text-[#93a5a2]">Akun ini tidak punya akses admin. Masuk dengan akun pengelola NAVORA, lalu ketuk bintang logo 7 kali lagi.</p>
          </div>
        ) : (
          <>
            <div className="flex rounded-full bg-white/5 p-1" role="tablist" aria-label="Panel admin">
              <button type="button" role="tab" aria-selected={tab === "isi"} onClick={() => setTab("isi")} className={`flex-1 rounded-full px-3 py-2 text-sm ${tab === "isi" ? "bg-[#223431] text-white" : "text-[#90a3a0]"}`}>Isi ASEAN</button>
              <button type="button" role="tab" aria-selected={tab === "jurnal"} onClick={() => setTab("jurnal")} className={`flex-1 rounded-full px-3 py-2 text-sm ${tab === "jurnal" ? "bg-[#223431] text-white" : "text-[#90a3a0]"}`}>Jurnal</button>
            </div>

            {msg && <p role="status" className="text-sm text-[#8fd0c7]">{msg}</p>}

            {tab === "isi" ? (
              <>
                <form
                  className="grid gap-3 rounded-3xl border border-white/10 bg-[#16221f] p-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    act({ action: "save-entry", countryKey, section, title, body, photo }, "Isi ASEAN tersimpan.");
                    setTitle(""); setBody(""); setPhoto(null);
                  }}
                >
                  <h3 className="font-serif text-xl font-semibold">Tambah kuliner / tradisi</h3>
                  <label className="block text-xs text-[#93a5a2]">Negara
                    <select value={countryKey} onChange={(e) => setCountryKey(e.target.value)} className="adm-input mt-1">
                      {COUNTRIES.map((c) => <option key={c.key} value={c.key}>{c.flag} {c.name}</option>)}
                    </select>
                  </label>
                  <label className="block text-xs text-[#93a5a2]">Bagian
                    <select value={section} onChange={(e) => setSection(e.target.value)} className="adm-input mt-1">
                      <option value="food">Makanan khas</option>
                      <option value="tradition">Tradisi</option>
                    </select>
                  </label>
                  <label className="block text-xs text-[#93a5a2]">Judul
                    <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={80} placeholder="Contoh: Pad Thai" className="adm-input mt-1" />
                  </label>
                  <label className="block text-xs text-[#93a5a2]">Keterangan
                    <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} maxLength={500} placeholder="Cerita singkat tentang kuliner atau tradisi ini." className="adm-input mt-1" />
                  </label>
                  <label className="block text-xs text-[#93a5a2]">Foto
                    <input type="file" accept="image/*" onChange={(e) => onPhoto(e.target.files?.[0])} className="adm-input mt-1" />
                  </label>
                  {photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="Pratinjau foto" className="h-28 w-full rounded-2xl object-cover" />
                  )}
                  <button type="submit" disabled={busy || !title.trim()} className="btn-primary w-full disabled:opacity-50">Simpan</button>
                </form>

                <div className="grid gap-3">
                  {entries.length === 0 ? <p className="text-sm text-[#93a5a2]">Belum ada isi tambahan.</p> : entries.map((en) => (
                    <article key={en.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#16221f] p-3">
                      {en.photo_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={en.photo_url} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                      )}
                      <div className="min-w-0 flex-1">
                        <b className="block truncate text-sm">{en.title}</b>
                        <small className="block text-xs text-[#93a5a2]">{countryName(en.country_key)} · {en.section === "food" ? "Makanan khas" : "Tradisi"}</small>
                        {en.body && <p className="line-clamp-2 text-xs text-[#b9c8c5]">{en.body}</p>}
                      </div>
                      <button type="button" disabled={busy} onClick={() => act({ action: "delete-entry", id: en.id }, "Isi ASEAN dihapus.")} className="shrink-0 rounded-lg bg-[#3a2320] px-2.5 py-1.5 text-[11px] text-[#f0b3a8]">Hapus</button>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="grid gap-3">
                <p className="text-sm text-[#93a5a2]">Masuk dengan akun admin untuk melihat jurnal. Di sini admin bisa menghapus postingan siapa pun.</p>
                {posts.length === 0 ? <p className="text-sm text-[#93a5a2]">Belum ada jurnal.</p> : posts.map((p) => (
                  <article key={p.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#16221f] p-3">
                    <div className="min-w-0 flex-1">
                      <b className="block truncate text-sm">{p.title}</b>
                      <small className="block text-xs text-[#93a5a2]">{p.user_name} · {p.user_email}</small>
                      {p.body && <p className="line-clamp-2 text-xs text-[#b9c8c5]">{p.body}</p>}
                    </div>
                    <button type="button" disabled={busy} onClick={() => act({ action: "delete-post", id: p.id }, "Jurnal dihapus oleh admin.")} className="shrink-0 rounded-lg bg-[#3a2320] px-2.5 py-1.5 text-[11px] text-[#f0b3a8]">Hapus</button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <style>{`.adm-input{width:100%;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:#1c2b29;color:#eae5db;padding:10px 12px;font-size:14px;outline:none}.adm-input:focus{border-color:#2f8b83}`}</style>
    </div>
  );
}
