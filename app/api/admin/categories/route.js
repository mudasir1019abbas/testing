import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { validateCategory } from "@/lib/adminValidators";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshCatalog } from "@/lib/refresh";
import { saveCategory, slugTaken } from "@/models/Category";

// POST: create a category
export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  const { errors, data } = validateCategory(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(slug));
    const id = await saveCategory(0, data);
    refreshCatalog();
    return json({ id }, 201);
  } catch (err) {
    return serverError(err, "category create");
  }
}
