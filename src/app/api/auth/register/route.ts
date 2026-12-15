import { cookies } from "next/headers";
import { createUser, findUserByEmail } from "@/lib/db";
import { SESSION_COOKIE, createSession } from "@/lib/session";
import { cookieOptions } from "@/lib/auth";
import { redirectTo } from "../../redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const form = await request.formData();
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const back = (error: string) =>
    redirectTo(`/register?error=${encodeURIComponent(error)}`);

  if (name.length < 2) return back("Nama minimal 2 karakter.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return back("Format email tidak valid.");
  if (password.length < 6) return back("Kata sandi minimal 6 karakter.");
  if (await findUserByEmail(email)) return back("Email ini sudah terdaftar. Coba masuk.");

  const user = await createUser(name, email, password);
  const token = await createSession(user.id);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, cookieOptions());
  return redirectTo("/dashboard");
}
