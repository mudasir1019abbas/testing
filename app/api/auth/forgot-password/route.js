import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { sendPasswordResetEmail } from "@/lib/authEmails";
import { findUserByEmail } from "@/models/User";

// POST { email }: emails a reset link if the account exists. Same reply either way.
export async function POST(request) {
  const limit = rateLimit(request, "forgot", { limit: 5, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const body = await readJson(request);
  const email = String(body?.email || "").trim().toLowerCase();
  if (!email) return fail("Enter your email address.", 422);

  try {
    await connectDB();
    const user = await findUserByEmail(email, { withHash: true });
    if (user) await sendPasswordResetEmail(user, user.passwordHash);
    return json({ message: "If an account exists for that email, we have sent a reset link. It is valid for 30 minutes." });
  } catch (err) {
    return serverError(err, "forgot password");
  }
}
