import "server-only";
import { cookies } from "next/headers";
import { REMEMBER_MAX_AGE, SESSION_COOKIE, SHORT_SESSION_AGE, signSession, verifySession } from "@/lib/jwt";

// remember = true  ("Remember me" ticked): the user stays signed in for 30 days.
// remember = false: a browser-session cookie (gone when the browser closes), valid for at most 1 day.
export async function createSession(userId, { remember = false } = {}) {
  const token = await signSession(userId, remember ? REMEMBER_MAX_AGE : SHORT_SESSION_AGE);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, // not readable from JavaScript, protects against XSS token theft
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // blocks cross-site POSTs (CSRF)
    path: "/",
    ...(remember ? { maxAge: REMEMBER_MAX_AGE } : {}), // no maxAge = cookie lasts until the browser closes
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSessionUserId() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySession(token);
}
