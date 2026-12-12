import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { validateRegister } from "@/lib/validators";
import { sendVerificationEmail } from "@/lib/authEmails";
import { createUser, toPublicUser, userExistsByEmail } from "@/models/User";

// Creates the account but does NOT log the user in. They must confirm their email first.
export async function POST(request) {
  const limit = rateLimit(request, "register", { limit: 10, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  const errors = validateRegister(body);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0], 422, { errors });

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();
  try {
    await connectDB();

    if (await userExistsByEmail(email)) {
      return fail("An account with this email already exists.", 409);
    }

    const passwordHash = await bcrypt.hash(body.password, 12);
    const company = typeof body.company === "string" ? body.company.trim() || null : null;
    const user = await createUser({ name, email, passwordHash, company });

    try {
      await sendVerificationEmail(user);
    } catch (err) {
      // The account is saved; the visitor can ask for a new link from the login page.
      console.error("[register] verification email failed:", err.message);
    }
    return json({ user: toPublicUser(user), needsVerification: true }, 201);
  } catch (err) {
    // Two sign-ups racing on the same email hit the unique index
    if (err?.code === "ER_DUP_ENTRY") return fail("An account with this email already exists.", 409);
    return serverError(err, "register");
  }
}
