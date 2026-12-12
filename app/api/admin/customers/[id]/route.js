import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId } from "@/lib/adminValidators";
import { getBranch } from "@/models/Branch";
import { findUserById, updateCustomer } from "@/models/User";

// PATCH { status: "pending" | "verified", branchId }  -> approve a customer / assign a branch
export async function PATCH(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);
  if (!["pending", "verified"].includes(body.status)) return fail("Choose a valid status.", 422);

  try {
    await connectDB();
    if (!(await findUserById(id))) return fail("Customer not found.", 404);
    const branchId = toId(body.branchId);
    if (branchId && !(await getBranch(branchId))) return fail("Branch not found.", 422);

    await updateCustomer(id, { status: body.status, branchId });
    return json({ message: "Customer updated." });
  } catch (err) {
    return serverError(err, "customer update");
  }
}
