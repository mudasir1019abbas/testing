import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { validateBranch } from "@/lib/adminValidators";
import { saveBranch } from "@/models/Branch";

export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  const { errors, data } = validateBranch(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    return json({ id: await saveBranch(0, data) }, 201);
  } catch (err) {
    return serverError(err, "branch create");
  }
}
