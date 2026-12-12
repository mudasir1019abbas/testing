import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { verifyActionToken } from "@/lib/jwt";
import { createSession } from "@/lib/session";
import { findUserById, markEmailVerified, parseUserId, toPublicUser } from "@/models/User";

// POST { token }: confirms the email from the link, then signs the user in.
export async function POST(request) {
  const body = await readJson(request);
  const payload = await verifyActionToken(body?.token, "verify-email");
  const userId = payload && parseUserId(payload.sub);
  if (!userId) return fail("This link is invalid or has expired. Ask for a new one from the login page.", 400);

  try {
    await connectDB();
    await markEmailVerified(userId);
    await createSession(userId);
    return json({ user: toPublicUser(await findUserById(userId)) });
  } catch (err) {
    return serverError(err, "verify email");
  }
}
