import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { validateProduct } from "@/lib/adminValidators";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshCatalog } from "@/lib/refresh";
import { saveProduct, slugTaken } from "@/models/Product";

// POST: create a product
export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  const { errors, data } = validateProduct(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(data.categoryId, slug));
    const id = await saveProduct(0, data);
    refreshCatalog();
    return json({ id }, 201);
  } catch (err) {
    return serverError(err, "product create");
  }
}
