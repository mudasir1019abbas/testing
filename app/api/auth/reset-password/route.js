import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { verifyActionToken } from "@/lib/jwt";
import { passwordFingerprint } from "@/lib/authEmails";
import { getPasswordHash, markEmailVerified, parseUserId, setPasswordHash } from "@/models/User";

// POST { token, password }: sets a new password. A link works only once, because
// the password hash changes and the link no longer matches it.
export async function POST(request) {
  const body = await readJson(request);
  const payload = await verifyActionToken(body?.token, "reset-password");
  const userId = payload && parseUserId(payload.sub);
  if (!userId) return fail("This reset link is invalid or has expired. Ask for a new one.", 400);

  const password = typeof body.password === "string" ? body.password : "";
  if (password.length < 8) return fail("Use at least 8 characters.", 422);
  if (password.length > 128) return fail("Password is too long.", 422);

  try {
    await connectDB();
    const currentHash = await getPasswordHash(userId);
    if (!currentHash || passwordFingerprint(currentHash) !== payload.fp) {
      return fail("This reset link was already used. Ask for a new one.", 400);
    }
    await setPasswordHash(userId, await bcrypt.hash(password, 12));
    await markEmailVerified(userId); // they proved they own the inbox
    return json({ message: "Your password has been changed. You can log in now." });
  } catch (err) {
    return serverError(err, "reset password");
  }
}
