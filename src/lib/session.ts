import { cookies } from "next/headers";
import { createSession, deleteSession, findUserBySession, type User } from "./db";

export const SESSION_COOKIE = "navora_session";

export { createSession, deleteSession };

export async function getCurrentUser(): Promise<User | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return (await findUserBySession(token)) ?? null;
}
