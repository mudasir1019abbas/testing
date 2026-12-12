// Edge-safe JWT helpers (only depend on `jose`), used by route handlers AND proxy.js.
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "ajrak_session";
export const REMEMBER_MAX_AGE = 60 * 60 * 24 * 30; // "Remember me" ticked: 30 days, in seconds
export const SHORT_SESSION_AGE = 60 * 60 * 24; // not ticked: the cookie ends when the browser closes, and the token lasts 1 day

function getKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set to a random string of at least 32 characters.");
  }
  return new TextEncoder().encode(secret);// TextEncoder converts secreatetext into UTF-8 bytes into array
}

export async function signSession(userId, seconds = SHORT_SESSION_AGE) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(`${seconds}s`)
    .sign(getKey());
}

// Returns the user id, or null when the token is missing / invalid / expired.
export async function verifySession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getKey(), { algorithms: ["HS256"] });
    if (payload.purpose) return null; // email-link tokens are never login sessions
    return payload.sub ?? null;
  } catch {
    return null;
  }
}

// Short-lived signed links for email verification and password reset.
// The "purpose" claim stops a link of one kind from being used for another.
export async function signActionToken(userId, purpose, minutes, extra = {}) {
  return new SignJWT({ ...extra, purpose })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(`${minutes}m`)
    .sign(getKey());
}

// Returns the payload when the token is valid for this purpose, otherwise null.
export async function verifyActionToken(token, purpose) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getKey(), { algorithms: ["HS256"] });
    return payload.purpose === purpose ? payload : null;
  } catch {
    return null;
  }
}
