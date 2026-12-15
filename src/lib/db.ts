import { randomBytes } from "node:crypto";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
};

export type JournalEntry = {
  id: number;
  user_id: number;
  country: string;
  title: string;
  body: string;
  created_at: string;
};

export type Checkpoint = {
  id: number;
  user_id: number;
  label: string;
  done: number;
  created_at: string;
};

export type FriendCandidate = {
  id: number;
  name: string;
  email: string;
  sharing: number;
  lat: number | null;
  lng: number | null;
  updated_at: string | null;
  friend_status: "none" | "pending_out" | "pending_in" | "accepted";
};

export type FriendLocation = {
  id: number;
  name: string;
  email: string;
  lat: number | null;
  lng: number | null;
  updated_at: string | null;
};

async function hashPassword(
  password: string,
  salt = randomBytes(8).toString("hex"),
) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  const hash = Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${salt}:${hash}`;
}

export async function verifyPassword(password: string, stored: string) {
  const salt = stored.split(":")[0];
  return (await hashPassword(password, salt)) === stored;
}

/* ---------- database access: D1 (online) ---------- */

type D1Like = {
  prepare: (sql: string) => {
    bind: (...args: unknown[]) => {
      first: <T>() => Promise<T | null>;
      all: <T>() => Promise<{ results: T[] }>;
      run: () => Promise<unknown>;
    };
    first: <T>() => Promise<T | null>;
    all: <T>() => Promise<{ results: T[] }>;
    run: () => Promise<{ meta?: { last_row_id?: number } }>;
  };
};

let d1Promise: Promise<D1Like | null> | null = null;

async function getD1(): Promise<D1Like | null> {
  if (!d1Promise) {
    d1Promise = (async () => {
      try {
        const mod = await import("@opennextjs/cloudflare");
        const ctx = await mod.getCloudflareContext({ async: true });
        const env = ctx.env as Record<string, unknown>;
        const db = env.DB as D1Like | undefined;
        return db ?? null;
      } catch {
        return null;
      }
    })();
  }
  return d1Promise;
}

const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Traveler',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS journal_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    country TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS checkpoints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS friendships (
    requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    addressee_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (requester_id, addressee_id)
  )`,
  `CREATE TABLE IF NOT EXISTS locations (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    lat REAL,
    lng REAL,
    sharing INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS guide_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    country_key TEXT NOT NULL,
    section TEXT NOT NULL CHECK (section IN ('food', 'tradition')),
    title TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    photo_url TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_users_email_lower ON users(LOWER(email))`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token)`,
  `CREATE INDEX IF NOT EXISTS idx_journal_user ON journal_entries(user_id, id DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_checkpoints_user ON checkpoints(user_id, done, id DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_friendships_requester ON friendships(requester_id, status)`,
  `CREATE INDEX IF NOT EXISTS idx_friendships_addressee ON friendships(addressee_id, status)`,
];

let readyPromise: Promise<D1Like | null> | null = null;

async function ensureSchema(): Promise<D1Like | null> {
  if (!readyPromise) {
    readyPromise = (async () => {
      const d1 = await getD1();
      if (!d1) return null;
      for (const stmt of SCHEMA) {
        await d1.prepare(stmt).run();
      }
      await seedIfEmpty(d1);
      return d1;
    })().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

async function qFirst<T>(
  sql: string,
  params: unknown[] = [],
): Promise<T | undefined> {
  const d1 = await ensureSchema();
  if (!d1) throw new Error("Database online (D1) tidak tersedia.");
  const stmt = d1.prepare(sql);
  const bound = params.length ? stmt.bind(...params) : stmt;
  return ((await bound.first<T>()) ?? undefined) as T | undefined;
}

async function qAll<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  const d1 = await ensureSchema();
  if (!d1) throw new Error("Database online (D1) tidak tersedia.");
  const stmt = d1.prepare(sql);
  const bound = params.length ? stmt.bind(...params) : stmt;
  const res = await bound.all<T>();
  return res.results ?? [];
}

async function qRun(
  sql: string,
  params: unknown[] = [],
): Promise<{ lastInsertRowid: number }> {
  const d1 = await ensureSchema();
  if (!d1) throw new Error("Database online (D1) tidak tersedia.");
  const stmt = d1.prepare(sql);
  const bound = params.length ? stmt.bind(...params) : stmt;
  const res = (await bound.run()) as { meta?: { last_row_id?: number } };
  return { lastInsertRowid: Number(res?.meta?.last_row_id ?? 0) };
}

async function seedIfEmpty(d1: D1Like) {
  const countRow = await d1
    .prepare("SELECT COUNT(*) AS count FROM users")
    .first<{ count: number }>();
  if ((countRow?.count ?? 0) > 0) {
    const demo = await d1
      .prepare("SELECT id FROM users WHERE email = 'demo@navora.app'")
      .first<{ id: number }>();
    if (demo) await seedJournal(d1, demo.id);
    return;
  }

  const demoHash = await hashPassword("navora123");
  const timHash = await hashPassword("navora123");
  await d1
    .prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)")
    .bind("Hafshah Rafiqah", "demo@navora.app", demoHash, "Admin")
    .run();
  await d1
    .prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)")
    .bind("Tim Navora", "tim@navora.app", timHash, "Traveler")
    .run();
  const row = await d1
    .prepare("SELECT id FROM users WHERE email = 'demo@navora.app'")
    .first<{ id: number }>();
  if (row?.id) await seedJournal(d1, row.id);
}

async function seedJournal(d1: D1Like, demoId: number) {
  const countOf = async (table: string) => {
    const r = await d1
      .prepare(`SELECT COUNT(*) AS count FROM ${table}`)
      .first<{ count: number }>();
    return r?.count ?? 0;
  };
  if ((await countOf("journal_entries")) > 0) return;
  if ((await countOf("checkpoints")) > 0) return;

  const journals: Array<[string, string, string]> = [
    [
      "thailand",
      "Sunset di Wat Arun",
      "Menara Wat Arun saat matahari terbenam. Datang sore, bawa botol minum, dan naik perahu dari dermaga Tha Tien.",
    ],
    [
      "kamboja",
      "Menunggu fajar di Angkor Wat",
      "Angkor Wat paling tenang sebelum pukul tujuh pagi. Sewa sepeda dan siapkan tiket satu hari.",
    ],
    [
      "indonesia",
      "Pantai selatan Yogyakarta",
      "Jalan sore di pantai baru, lalu makan malam gudeg di kota. Cuaca cerah dan ramai di akhir pekan.",
    ],
  ];
  const checkpoints: Array<[string, number]> = [
    ["Pesan tiket pesawat", 1],
    ["Siapkan eSIM Asia Tenggara", 0],
    ["Tukar uang tunai", 0],
  ];

  for (const [country, title, body] of journals) {
    await d1
      .prepare("INSERT INTO journal_entries (user_id, country, title, body) VALUES (?, ?, ?, ?)")
      .bind(demoId, country, title, body)
      .run();
  }
  for (const [label, done] of checkpoints) {
    await d1
      .prepare("INSERT INTO checkpoints (user_id, label, done) VALUES (?, ?, ?)")
      .bind(demoId, label, done)
      .run();
  }
}

/* ---------- users ---------- */

export async function findUserByEmail(email: string) {
  return qFirst<User & { password_hash: string }>(
    "SELECT * FROM users WHERE email = ?",
    [email.trim().toLowerCase()],
  );
}

export async function findUserById(id: number) {
  return qFirst<User>(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id],
  );
}

export async function createUser(name: string, email: string, password: string) {
  const hash = await hashPassword(password);
  const info = await qRun(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name.trim(), email.trim().toLowerCase(), hash],
  );
  return (await findUserById(info.lastInsertRowid))!;
}

export async function countUsers() {
  const row = await qFirst<{ count: number }>("SELECT COUNT(*) AS count FROM users");
  return row?.count ?? 0;
}

/* ---------- journal & checkpoints ---------- */

export async function listJournal(userId: number) {
  return qAll<JournalEntry>(
    "SELECT * FROM journal_entries WHERE user_id = ? ORDER BY id DESC",
    [userId],
  );
}

export async function createJournal(
  userId: number,
  country: string,
  title: string,
  body: string,
) {
  await qRun(
    "INSERT INTO journal_entries (user_id, country, title, body) VALUES (?, ?, ?, ?)",
    [userId, country, title, body],
  );
}

export async function deleteJournal(userId: number, id: number) {
  await qRun("DELETE FROM journal_entries WHERE id = ? AND user_id = ?", [id, userId]);
}

export async function listCheckpoints(userId: number) {
  return qAll<Checkpoint>(
    "SELECT * FROM checkpoints WHERE user_id = ? ORDER BY done, id DESC",
    [userId],
  );
}

export async function createCheckpoint(userId: number, label: string) {
  await qRun("INSERT INTO checkpoints (user_id, label) VALUES (?, ?)", [userId, label]);
}

export async function toggleCheckpoint(userId: number, id: number) {
  await qRun("UPDATE checkpoints SET done = 1 - done WHERE id = ? AND user_id = ?", [
    id,
    userId,
  ]);
}

export async function deleteCheckpoint(userId: number, id: number) {
  await qRun("DELETE FROM checkpoints WHERE id = ? AND user_id = ?", [id, userId]);
}

/* ---------- sessions ---------- */

export async function createSession(userId: number) {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await qRun("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)", [
    token,
    userId,
    expires,
  ]);
  return token;
}

export async function findUserBySession(token: string) {
  const nowIso = new Date().toISOString();
  return qFirst<User>(
    `SELECT u.id, u.name, u.email, u.role, u.created_at
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token = ? AND s.expires_at > ?`,
    [token, nowIso],
  );
}

export async function deleteSession(token: string) {
  await qRun("DELETE FROM sessions WHERE token = ?", [token]);
}

/* ---------- friends & location (Cari Teman) ---------- */

export async function searchUsers(meId: number, query: string) {
  const q = `%${query.trim().toLowerCase()}%`;
  const rows = await qAll<FriendCandidate & { f_status: string | null; f_requester: number | null }>(
    `SELECT u.id, u.name, u.email,
            COALESCE(l.sharing, 0) AS sharing, l.lat AS lat, l.lng AS lng, l.updated_at AS updated_at,
            f.status AS f_status, f.requester_id AS f_requester
     FROM users u
     LEFT JOIN locations l ON l.user_id = u.id
     LEFT JOIN friendships f ON (f.requester_id = ? AND f.addressee_id = u.id)
                             OR (f.requester_id = u.id AND f.addressee_id = ?)
     WHERE u.id != ? AND (LOWER(u.name) LIKE ? OR LOWER(u.email) LIKE ?)
     ORDER BY u.name ASC LIMIT 20`,
    [meId, meId, meId, q, q],
  );
  return rows.map((r) => {
    let friend_status: FriendCandidate["friend_status"] = "none";
    if (r.f_status === "accepted") friend_status = "accepted";
    else if (r.f_status === "pending" && r.f_requester === meId) friend_status = "pending_out";
    else if (r.f_status === "pending") friend_status = "pending_in";
    return {
      id: r.id,
      name: r.name,
      email: r.email,
      sharing: r.sharing,
      lat: r.lat,
      lng: r.lng,
      updated_at: r.updated_at,
      friend_status,
    } satisfies FriendCandidate;
  });
}

export async function listFriends(meId: number) {
  return qAll<FriendLocation>(
    `SELECT u.id, u.name, u.email, l.lat AS lat, l.lng AS lng, l.updated_at AS updated_at
     FROM friendships f
     JOIN users u ON u.id = CASE WHEN f.requester_id = ? THEN f.addressee_id ELSE f.requester_id END
     LEFT JOIN locations l ON l.user_id = u.id
     WHERE f.status = 'accepted' AND (f.requester_id = ? OR f.addressee_id = ?)`,
    [meId, meId, meId],
  );
}

export async function listIncomingRequests(meId: number) {
  return qAll<User>(
    `SELECT u.id, u.name, u.email, u.role, u.created_at
     FROM friendships f JOIN users u ON u.id = f.requester_id
     WHERE f.addressee_id = ? AND f.status = 'pending' ORDER BY f.created_at DESC`,
    [meId],
  );
}

export async function sendFriendRequest(meId: number, otherId: number) {
  if (meId === otherId) return;
  const existing = await qFirst(
    `SELECT status FROM friendships
     WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)`,
    [meId, otherId, otherId, meId],
  );
  if (existing) return;
  await qRun(
    "INSERT INTO friendships (requester_id, addressee_id, status) VALUES (?, ?, 'pending')",
    [meId, otherId],
  );
}

export async function respondFriendRequest(meId: number, otherId: number, accept: boolean) {
  if (accept) {
    await qRun(
      "UPDATE friendships SET status = 'accepted' WHERE requester_id = ? AND addressee_id = ? AND status = 'pending'",
      [otherId, meId],
    );
  } else {
    await qRun(
      "DELETE FROM friendships WHERE requester_id = ? AND addressee_id = ? AND status = 'pending'",
      [otherId, meId],
    );
  }
}

export async function removeFriend(meId: number, otherId: number) {
  await qRun(
    `DELETE FROM friendships
     WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)`,
    [meId, otherId, otherId, meId],
  );
}

export async function getMyLocation(userId: number) {
  const row = await qFirst<{ lat: number | null; lng: number | null; sharing: number; updated_at: string | null }>(
    "SELECT lat, lng, sharing, updated_at FROM locations WHERE user_id = ?",
    [userId],
  );
  return row ?? { lat: null, lng: null, sharing: 0, updated_at: null };
}

export async function setSharing(userId: number, sharing: boolean) {
  const now = new Date().toISOString();
  await qRun(
    `INSERT INTO locations (user_id, sharing, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET sharing = excluded.sharing, updated_at = excluded.updated_at`,
    [userId, sharing ? 1 : 0, now],
  );
  if (!sharing) {
    await qRun("UPDATE locations SET lat = NULL, lng = NULL WHERE user_id = ?", [userId]);
  }
}

export async function updateLocation(userId: number, lat: number, lng: number) {
  const now = new Date().toISOString();
  const prev = await getMyLocation(userId);
  // Jangan tulis ke database kalau posisi hampir sama dengan sebelumnya.
  // GPS di HP mengirim posisi sangat sering; throttle ini menjaga API tetap ringan.
  if (prev.sharing === 1 && prev.lat != null && prev.lng != null) {
    const moved = Math.abs(prev.lat - lat) + Math.abs(prev.lng - lng);
    if (moved < 0.0002) return;
  }
  await qRun(
    `INSERT INTO locations (user_id, lat, lng, sharing, updated_at) VALUES (?, ?, ?, 1, ?)
     ON CONFLICT(user_id) DO UPDATE SET lat = excluded.lat, lng = excluded.lng, sharing = 1, updated_at = excluded.updated_at`,
    [userId, lat, lng, now],
  );
}

/* ---------- guide admin (disamakan dengan aplikasi Hafshah) ---------- */

export type GuideEntry = {
  id: number;
  country_key: string;
  section: string;
  title: string;
  body: string;
  photo_url: string | null;
  created_at: string;
};

export type AdminJournalRow = JournalEntry & { user_name: string; user_email: string };

export async function listGuideEntries() {
  return qAll<GuideEntry>("SELECT * FROM guide_entries ORDER BY id DESC LIMIT 200");
}

export async function createGuideEntry(countryKey: string, section: string, title: string, body: string, photoUrl: string | null) {
  if (section !== "food" && section !== "tradition") return;
  await qRun("INSERT INTO guide_entries (country_key, section, title, body, photo_url) VALUES (?, ?, ?, ?, ?)", [countryKey, section, title.slice(0, 80), body.slice(0, 500), photoUrl]);
}

export async function deleteGuideEntry(id: number) {
  await qRun("DELETE FROM guide_entries WHERE id = ?", [id]);
}

export async function listAllJournal() {
  return qAll<AdminJournalRow>(
    `SELECT j.*, u.name AS user_name, u.email AS user_email
     FROM journal_entries j JOIN users u ON u.id = j.user_id
     ORDER BY j.id DESC LIMIT 200`,
  );
}

export async function deleteJournalAsAdmin(id: number) {
  await qRun("DELETE FROM journal_entries WHERE id = ?", [id]);
}
