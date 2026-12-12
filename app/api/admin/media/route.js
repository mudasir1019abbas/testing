import { connectDB } from "@/lib/db";
import { fail, json, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { saveImage } from "@/lib/uploads";
import { createMedia } from "@/models/Media";

// POST (multipart form: "file" and "type" = blog | banner | product | menu)
// Saves the picture in its own folder under public/upload/image/<type>/
export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  let form;
  try {
    form = await request.formData();
  } catch {
    return fail("Upload a file using a form.", 400);
  }
  const file = form.get("file");
  const type = String(form.get("type") || "blog");

  try {
    const image = await saveImage(file, type);
    await connectDB();
    const media = await createMedia(image);
    return json({ media }, 201);
  } catch (err) {
    // saveImage throws readable messages for bad files (too big, not an image, ...)
    if (err instanceof Error && /image|large|JPG|file/i.test(err.message)) return fail(err.message, 422);
    return serverError(err, "media upload");
  }
}
