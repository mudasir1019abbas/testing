import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId } from "@/lib/adminValidators";
import { setContactMessageStatus } from "@/models/ContactMessage";

// PATCH { status: "new" | "read" | "replied" }  -> website contact-form messages
export async function PATCH(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body || !["new", "read", "replied"].includes(body.status)) return fail("Invalid request.", 400);

  try {
    await connectDB();
    await setContactMessageStatus(id, body.status);
    return json({ message: "Message updated." });
  } catch (err) {
    return serverError(err, "message update");
  }
}
