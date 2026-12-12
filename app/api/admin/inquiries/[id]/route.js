import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId, validateInquiryReply } from "@/lib/adminValidators";
import { getInquiry, updateInquiry } from "@/models/Inquiry";

// PATCH { status, adminReply }  -> answer a customer inquiry
export async function PATCH(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);

  const { errors, data } = validateInquiryReply(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    if (!(await getInquiry(id))) return fail("Inquiry not found.", 404);
    await updateInquiry(id, data);
    return json({ message: "Inquiry updated." });
  } catch (err) {
    return serverError(err, "inquiry update");
  }
}
