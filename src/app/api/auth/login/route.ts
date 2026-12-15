import { cookies } from "next/headers";
import { findUserByEmail, verifyPassword } from "@/lib/db";
import { SESSION_COOKIE, createSession } from "@/lib/session";
import { cookieOptions } from "@/lib/auth";
import { redirectTo } from "../../redirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const back = (error: string) =>
    redirectTo(`/login?error=${encodeURIComponent(error)}`);

  if (!email || !password) return back("Email dan kata sandi wajib diisi.");

  const user = await findUserByEmail(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return back("Email atau kata sandi salah.");
  }

  const token = await createSession(user.id);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, cookieOptions());
  return redirectTo("/dashboard");
}
