import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  findUserBySession,
  getMyLocation,
  listFriends,
  listIncomingRequests,
  removeFriend,
  respondFriendRequest,
  searchUsers,
  sendFriendRequest,
  setSharing,
  updateLocation,
} from "@/lib/db";
import { SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function currentUser() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? await findUserBySession(token) : null;
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return json({ error: "Belum masuk." }, 401);

  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  const [results, friends, incoming, mine] = await Promise.all([
    q.length >= 2 ? searchUsers(user.id, q) : Promise.resolve([]),
    listFriends(user.id),
    listIncomingRequests(user.id),
    getMyLocation(user.id),
  ]);
  return json({ me: { id: user.id, name: user.name, email: user.email }, results, friends, incoming, mine });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return json({ error: "Belum masuk." }, 401);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Data tidak valid." }, 400);
  }

  const action = String(body.action ?? "");

  if (action === "add") {
    const otherId = Number(body.otherId);
    if (!Number.isInteger(otherId) || otherId <= 0) return json({ error: "Teman tidak valid." }, 400);
    await sendFriendRequest(user.id, otherId);
    return json({ ok: true });
  }

  if (action === "accept" || action === "decline") {
    const otherId = Number(body.otherId);
    if (!Number.isInteger(otherId) || otherId <= 0) return json({ error: "Teman tidak valid." }, 400);
    await respondFriendRequest(user.id, otherId, action === "accept");
    return json({ ok: true });
  }

  if (action === "remove") {
    const otherId = Number(body.otherId);
    if (!Number.isInteger(otherId) || otherId <= 0) return json({ error: "Teman tidak valid." }, 400);
    await removeFriend(user.id, otherId);
    return json({ ok: true });
  }

  if (action === "sharing") {
    const sharing = body.sharing === true;
    await setSharing(user.id, sharing);
    return json({ ok: true, sharing });
  }

  if (action === "location") {
    const lat = Number(body.lat);
    const lng = Number(body.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return json({ error: "Koordinat tidak valid." }, 400);
    }
    await updateLocation(user.id, lat, lng);
    return json({ ok: true });
  }

  return json({ error: "Aksi tidak dikenal." }, 400);
}
