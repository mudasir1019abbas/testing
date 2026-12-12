import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError, tooMany } from "@/lib/http";
import { rateLimit } from "@/lib/rateLimit";
import { getCurrentUser } from "@/lib/currentUser";
import { postExists } from "@/lib/postKeys";
import { addComment, listComments } from "@/models/Engagement";

// GET /api/comments?key=blog:my-slug  ->  { comments: [{ id, name, body, createdAt, canDelete }] }
export async function GET(request) {
  await connection();
  try {
    const key = new URL(request.url).searchParams.get("key") || "";
    if (!(await postExists(key))) return fail("Article not found.", 404);

    await connectDB();
    const user = await getCurrentUser();
    const comments = await listComments(key);
    return json({
      comments: comments.map(({ userId, ...comment }) => ({
        ...comment,
        canDelete: Boolean(user && (user.isAdmin || user.id === userId)),
      })),
    });
  } catch (err) {
    return serverError(err, "comments list");
  }
}

// POST { key, body }  (login required)
export async function POST(request) {
  const limit = rateLimit(request, "comment", { limit: 10, windowMs: 10 * 60 * 1000 });
  if (!limit.ok) return tooMany(limit.retryAfter);

  const data = await readJson(request);
  if (!data) return fail("Invalid request.", 400);
  const text = typeof data.body === "string" ? data.body.trim() : "";
  if (text.length < 2) return fail("Please write a comment.", 422);
  if (text.length > 1000) return fail("Comments can be up to 1000 characters.", 422);

  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return fail("Please log in to comment.", 401);
    if (!(await postExists(data.key))) return fail("Article not found.", 404);

    await addComment(data.key, user.id, text);
    return json({ message: "Comment added." }, 201);
  } catch (err) {
    return serverError(err, "comment add");
  }
}
