import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { preparePost } from "@/lib/preparePost";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshPosts } from "@/lib/refresh";
import { savePost, slugTaken } from "@/models/Post";

// POST { type: "blog" | "news", ...fields }
export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const body = await readJson(request);
  if (!body || !["blog", "news"].includes(body.type)) return fail("Invalid request.", 400);

  const { errors, data } = preparePost(body, body.type);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(data.type, slug));
    const id = await savePost(0, data);
    refreshPosts();
    return json({ id }, 201);
  } catch (err) {
    return serverError(err, "post create");
  }
}
