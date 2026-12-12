import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { validateProduct, toId } from "@/lib/adminValidators";
import { uniqueSlug } from "@/lib/uniqueSlug";
import { refreshCatalog } from "@/lib/refresh";
import { deleteProduct, getProduct, saveProduct, slugTaken } from "@/models/Product";

// PUT: update a product
export async function PUT(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  const body = await readJson(request);
  if (!id || !body) return fail("Invalid request.", 400);

  const { errors, data } = validateProduct(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    if (!(await getProduct(id))) return fail("Product not found.", 404);
    data.slug = await uniqueSlug(data.slug, (slug) => slugTaken(data.categoryId, slug, id));
    await saveProduct(id, data);
    refreshCatalog();
    return json({ id });
  } catch (err) {
    return serverError(err, "product update");
  }
}

// DELETE: remove a product
export async function DELETE(request, { params }) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return fail("Invalid request.", 400);

  try {
    await connectDB();
    await deleteProduct(id);
    refreshCatalog();
    return json({ message: "Product deleted." });
  } catch (err) {
    return serverError(err, "product delete");
  }
}
