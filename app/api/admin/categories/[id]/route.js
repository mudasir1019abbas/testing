import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { validateCategory, toId } from "@/lib/adminValidators";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshCatalog } from "@/lib/refresh";
import { deleteCategory, getCategory, saveCategory, slugTaken } from "@/models/Category";

export async function PUT(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);

  const { errors, data } = validateCategory(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    if (!(await getCategory(id))) return fail("Category not found.", 404);
    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(slug, id));
    await saveCategory(id, data);
    refreshCatalog();
    return json({ id });
  } catch (err) {
    return serverError(err, "category update");
  }
}

// DELETE: removes the category AND its products
export async function DELETE(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return fail("Invalid request.", 400);

  try {
    await connectDB();
    await deleteCategory(id);
    refreshCatalog();
    return json({ message: "Category deleted." });
  } catch (err) {
    return serverError(err, "category delete");
  }
}
