import { query } from "@/lib/db";
import { toIso } from "@/lib/slug";

const COLUMNS =
  "id, slug, title, description, overview, corridor, buyer_fit AS buyerFit, image, alt, sort_order AS sortOrder, updated_at AS updatedAt";

const toCategory = (row) =>
  row && {
    ...row,
    buyerFit: (row.buyerFit || "").split("\n").map((item) => item.trim()).filter(Boolean),
    updatedAt: toIso(row.updatedAt),
  };

export async function listCategories() {
  const rows = await query(
    `SELECT c.id, c.slug, c.title, c.description, c.image, c.sort_order AS sortOrder,
            (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS productCount
       FROM categories c ORDER BY c.sort_order, c.title`
  );
  return rows.map((row) => ({ ...row, productCount: Number(row.productCount) }));
}

export async function getCategory(id) {
  const rows = await query(`SELECT ${COLUMNS} FROM categories WHERE id = ? LIMIT 1`, [id]);
  return toCategory(rows[0]);
}

export async function countCategories() {
  const rows = await query("SELECT COUNT(*) AS total FROM categories");
  return Number(rows[0].total);
}

export async function saveCategory(id, data) {
  const values = [
    data.slug, data.title, data.description, data.overview, data.corridor,
    data.buyerFit.join("\n"), data.image || null, data.alt || null,
  ];
  if (id) {
    await query(
      "UPDATE categories SET slug = ?, title = ?, description = ?, overview = ?, corridor = ?, buyer_fit = ?, image = ?, alt = ? WHERE id = ?",
      [...values, id]
    );
    return id;
  }
  const result = await query(
    "INSERT INTO categories (slug, title, description, overview, corridor, buyer_fit, image, alt, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(c.sort_order), 0) + 1 FROM categories c))",
    values
  );
  return result.insertId;
}

export async function deleteCategory(id) {
  await query("DELETE FROM categories WHERE id = ?", [id]); // products are removed with it (FK cascade)
}

export async function slugTaken(slug, exceptId = 0) {
  const rows = await query("SELECT 1 AS taken FROM categories WHERE slug = ? AND id <> ? LIMIT 1", [slug, exceptId]);
  return rows.length > 0;
}
