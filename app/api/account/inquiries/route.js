import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { getCurrentUser } from "@/lib/currentUser";
import { validateNewInquiry } from "@/lib/adminValidators";
import { getBranch } from "@/models/Branch";
import { createInquiry } from "@/models/Inquiry";

// POST: a signed-in customer sends a quote / swatch / catalog request
export async function POST(request) {
  const limit = rateLimit(request, "inquiry", { limit: 10, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);
  const { errors, data } = validateNewInquiry(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return fail("Please log in.", 401);

    // Use the branch the customer picked, otherwise the branch assigned to them
    const branchId = data.branchId || user.branchId || null;
    if (branchId && !(await getBranch(branchId))) return fail("Branch not found.", 422);

    const inquiry = await createInquiry({ ...data, userId: user.id, branchId });
    return json({ ref: inquiry.ref }, 201);
  } catch (err) {
    return serverError(err, "inquiry create");
  }
}
