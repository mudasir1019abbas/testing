import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { sendVerificationEmail } from "@/lib/authEmails";
import { findUserByEmail } from "@/models/User";

// POST { email }: sends a new confirmation link. Always gives the same reply, so it
// cannot be used to find out which emails have accounts.
export async function POST(request) {
  const limit = rateLimit(request, "resend", { limit: 5, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const body = await readJson(request);
  const email = String(body?.email || "").trim().toLowerCase();
  if (!email) return fail("Enter your email address.", 422);

  try {
    await connectDB();
    const user = await findUserByEmail(email);
    if (user && !user.emailVerifiedAt) await sendVerificationEmail(user);
    return json({ message: "If that account is waiting for confirmation, we have sent a new link." });
  } catch (err) {
    return serverError(err, "resend verification");
  }
}
