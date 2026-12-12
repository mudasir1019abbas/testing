import { connectDB } from "@/lib/db";
import { fail, json, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId } from "@/lib/adminValidators";
import { removeImageFiles } from "@/lib/uploads";
import { deleteMedia, getMedia } from "@/models/Media";

// DELETE: removes the database row and the image files
export async function DELETE(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return fail("Invalid request.", 400);

  try {
    await connectDB();
    const media = await getMedia(id);
    if (!media) return fail("Image not found.", 404);
    await removeImageFiles(media.url, media.ogUrl);
    await deleteMedia(id);
    return json({ message: "Image deleted." });
  } catch (err) {
    return serverError(err, "media delete");
  }
}
