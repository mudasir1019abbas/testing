import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { createSession } from "@/lib/session";
import { checkEmailCode } from "@/lib/emailCode";
import { findUserByEmail, markEmailVerified, toPublicUser } from "@/models/User";

// POST { email, code }: confirms the email with the 6-digit code, then signs the user in.
export async function POST(request) {
  const limit = rateLimit(request, "verify-code", { limit: 10, windowMs: 15 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const body = await readJson(request);
  const email = String(body?.email || "").trim().toLowerCase();
  const code = String(body?.code || "").trim();
  if (!email || !/^\d{6}$/.test(code)) return fail("Enter the 6-digit code from your email.", 422);

  const wrong = () => fail("That code is wrong or has expired. Check the email or ask for a new code.", 400);
  try {
    await connectDB();
    const user = await findUserByEmail(email);
    if (!user || user.emailVerifiedAt) return wrong(); // same reply, so it reveals nothing about accounts
    if (!(await checkEmailCode(user.id, code))) return wrong();

    await markEmailVerified(user.id);
    await createSession(user.id);
    return json({ user: toPublicUser({ ...user, emailVerifiedAt: new Date() }) });
  } catch (err) {
    return serverError(err, "verify code");
  }
}
