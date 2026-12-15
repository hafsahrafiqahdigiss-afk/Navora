import { cookies } from "next/headers";
import {
  createCheckpoint,
  createJournal,
  deleteCheckpoint,
  deleteJournal,
  findUserBySession,
  toggleCheckpoint,
} from "@/lib/db";
import { countryByKey } from "@/lib/countries";
import { SESSION_COOKIE } from "@/lib/session";
import { redirectTo } from "../redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const user = token ? await findUserBySession(token) : null;
  if (!user) return redirectTo("/login");

  const form = await request.formData();
  const intent = String(form.get("intent") ?? "");
  const id = Number(form.get("id"));

  if (intent === "journal-add") {
    const country = String(form.get("country") ?? "");
    const title = String(form.get("title") ?? "").trim();
    const body = String(form.get("body") ?? "").trim();
    if (countryByKey(country) && title.length >= 2) {
      await createJournal(user.id, country, title.slice(0, 120), body.slice(0, 1000));
    }
  } else if (intent === "journal-delete" && Number.isInteger(id)) {
    await deleteJournal(user.id, id);
  } else if (intent === "checkpoint-add") {
    const label = String(form.get("label") ?? "").trim();
    if (label.length >= 2) await createCheckpoint(user.id, label.slice(0, 120));
  } else if (intent === "checkpoint-toggle" && Number.isInteger(id)) {
    await toggleCheckpoint(user.id, id);
  } else if (intent === "checkpoint-delete" && Number.isInteger(id)) {
    await deleteCheckpoint(user.id, id);
  }

  return redirectTo("/dashboard");
}
