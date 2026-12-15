import { cookies } from "next/headers";
import { SESSION_COOKIE, deleteSession } from "@/lib/session";
import { redirectTo } from "../../redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await deleteSession(token);
  store.delete(SESSION_COOKIE);
  return redirectTo("/login");
}
