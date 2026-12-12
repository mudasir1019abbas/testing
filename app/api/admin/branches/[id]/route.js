import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId, validateBranch } from "@/lib/adminValidators";
import { deleteBranch, saveBranch } from "@/models/Branch";

export async function PUT(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);

  const { errors, data } = validateBranch(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    await saveBranch(id, data);
    return json({ id });
  } catch (err) {
    return serverError(err, "branch update");
  }
}

export async function DELETE(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return fail("Invalid request.", 400);

  try {
    await connectDB();
    await deleteBranch(id);
    return json({ message: "Branch deleted." });
  } catch (err) {
    return serverError(err, "branch delete");
  }
}
