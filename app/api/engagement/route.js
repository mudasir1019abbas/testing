import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import { fail, json, serverError } from "@/lib/http";
import { getCurrentUser } from "@/lib/currentUser";
import { POST_KEY_RE, getEngagement } from "@/models/Engagement";

// GET /api/engagement?keys=blog:a,news:b  ->  { items: { "blog:a": { likes, comments, liked } } }
export async function GET(request) {
  await connection();
  try {
    const keys = (new URL(request.url).searchParams.get("keys") || "")
      .split(",")
      .filter((key) => POST_KEY_RE.test(key))
      .slice(0, 50);
    if (!keys.length) return fail("No valid post keys.", 400);

    await connectDB();
    const user = await getCurrentUser();
    return json({ items: await getEngagement(keys, user?.id || 0) });
  } catch (err) {
    return serverError(err, "engagement");
  }
}
