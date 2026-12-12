import { fail, json, readJson, serverError } from "@/lib/http";
import { getCurrentUser } from "@/lib/currentUser";
import { acceptTerms } from "@/models/User";

// A signed-in user accepts the current terms (after the terms changed).
export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return fail("Please log in first.", 401);

  const body = await readJson(request);
  if (!body || body.agree !== true) return fail("Please tick the box to accept the terms.", 422);

  try {
    await acceptTerms(user.id);
    return json({ redirectTo: user.isAdmin ? "/admin" : "/account" });
  } catch (err) {
    return serverError(err, "accept terms");
  }
}
