import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { toId } from "@/lib/adminValidators";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshPosts } from "@/lib/refresh";
import { deletePost, getPost, savePost, slugTaken } from "@/models/Post";
import { preparePost } from "@/lib/preparePost";

export async function PUT(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);

  try {
    await connectDB();
    const existing = await getPost(id);
    if (!existing) return fail("Post not found.", 404);

    const { errors, data } = preparePost(body, existing.type); // the type never changes
    if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(data.type, slug, id));
    await savePost(id, data);
    refreshPosts();
    return json({ id });
  } catch (err) {
    return serverError(err, "post update");
  }
}

export async function DELETE(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return fail("Invalid request.", 400);

  try {
    await connectDB();
    await deletePost(id);
    refreshPosts();
    return json({ message: "Post deleted." });
  } catch (err) {
    return serverError(err, "post delete");
  }
}
