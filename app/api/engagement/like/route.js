import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { getCurrentUser } from "@/lib/currentUser";
import { postExists } from "@/lib/postKeys";
import { toggleLike } from "@/models/Engagement";

// POST { key }  ->  { likes, comments, liked }   (adds the like, or removes it if it exists)
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return fail("Please log in to like this article.", 401);
    if (!(await postExists(body.key))) return fail("Article not found.", 404);

    return json(await toggleLike(body.key, user.id));
  } catch (err) {
    return serverError(err, "like");
  }
}
