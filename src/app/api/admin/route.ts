import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createGuideEntry,
  deleteGuideEntry,
  deleteJournalAsAdmin,
  findUserBySession,
  listAllJournal,
  listGuideEntries,
} from "@/lib/db";
import { countryByKey } from "@/lib/countries";
import { SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function currentUser() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? await findUserBySession(token) : null;
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function isAdmin(user: { role: string } | null) {
  return user?.role === "Admin";
}

export async function GET() {
  const user = await currentUser();
  if (!user) return json({ error: "Belum masuk." }, 401);
  if (!isAdmin(user)) return json({ error: "Bukan admin.", admin: false }, 403);
  const [entries, posts] = await Promise.all([listGuideEntries(), listAllJournal()]);
  return json({ admin: true, entries, posts });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return json({ error: "Belum masuk." }, 401);
  if (!isAdmin(user)) return json({ error: "Bukan admin." }, 403);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Data tidak valid." }, 400);
  }

  const action = String(body.action ?? "");

  if (action === "save-entry") {
    const countryKey = String(body.countryKey ?? "");
    const section = String(body.section ?? "");
    const title = String(body.title ?? "").trim();
    const text = String(body.body ?? "").trim();
    const photo = typeof body.photo === "string" && body.photo.startsWith("data:image/") ? body.photo : null;
    if (!countryByKey(countryKey)) return json({ error: "Negara tidak valid." }, 400);
    if (!title) return json({ error: "Judul tidak boleh kosong." }, 400);
    if (photo && photo.length > 7_000_000) return json({ error: "Foto terlalu besar. Maksimal 10 MB." }, 400);
    await createGuideEntry(countryKey, section, title, text, photo);
    return json({ ok: true });
  }

  if (action === "delete-entry" || action === "delete-post") {
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) return json({ error: "ID tidak valid." }, 400);
    if (action === "delete-entry") await deleteGuideEntry(id);
    else await deleteJournalAsAdmin(id);
    return json({ ok: true });
  }

  return json({ error: "Aksi tidak dikenal." }, 400);
}
