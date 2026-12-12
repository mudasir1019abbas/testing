import { query } from "@/lib/db";
import { int, toIso } from "@/lib/slug";

const COLUMNS = `p.id, p.category_id AS categoryId, c.title AS categoryTitle, c.slug AS categorySlug,
  p.slug, p.title, p.description, p.image, p.alt, p.status, p.updated_at AS updatedAt`;

const toProduct = (row) => row && { ...row, updatedAt: toIso(row.updatedAt) };

export async function listProducts({ search = "", categoryId = 0, limit = 20, offset = 0 } = {}) {
  const where = [];
  const params = [];
  if (search) {
    where.push("(p.title LIKE ? OR c.title LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }
  if (categoryId) {
    where.push("p.category_id = ?");
    params.push(categoryId);
  }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const countRows = await query(
    `SELECT COUNT(*) AS total FROM products p JOIN categories c ON c.id = p.category_id ${clause}`,
    params
  );
  const rows = await query(
    `SELECT ${COLUMNS} FROM products p JOIN categories c ON c.id = p.category_id ${clause}
      ORDER BY p.updated_at DESC, p.id DESC LIMIT ${int(limit, 20)} OFFSET ${int(offset)}`,
    params
  );
  return { total: Number(countRows[0].total), products: rows.map(toProduct) };
}

export async function getProduct(id) {
  const rows = await query(
    `SELECT ${COLUMNS} FROM products p JOIN categories c ON c.id = p.category_id WHERE p.id = ? LIMIT 1`,
    [id]
  );
  return toProduct(rows[0]);
}

export async function countProducts() {
  const rows = await query("SELECT COUNT(*) AS total FROM products");
  return Number(rows[0].total);
}

export async function saveProduct(id, data) {
  const values = [data.categoryId, data.slug, data.title, data.description || null, data.image || null, data.alt || null, data.status];
  if (id) {
    await query(
      "UPDATE products SET category_id = ?, slug = ?, title = ?, description = ?, image = ?, alt = ?, status = ? WHERE id = ?",
      [...values, id]
    );
    return id;
  }
  const result = await query(
    "INSERT INTO products (category_id, slug, title, description, image, alt, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
    values
  );
  return result.insertId;
}

export async function deleteProduct(id) {
  await query("DELETE FROM products WHERE id = ?", [id]);
}

export async function slugTaken(categoryId, slug, exceptId = 0) {
  const rows = await query(
    "SELECT 1 AS taken FROM products WHERE category_id = ? AND slug = ? AND id <> ? LIMIT 1",
    [categoryId, slug, exceptId]
  );
  return rows.length > 0;
}

// Everything the public website needs: categories with their published products.
export async function getPublicCatalog() {
  const categories = await query(
    "SELECT id, slug, title, description, overview, corridor, buyer_fit AS buyerFit, image, alt FROM categories ORDER BY sort_order, title"
  );
  const products = await query(
    "SELECT id, category_id AS categoryId, slug, title, description, image, alt FROM products WHERE status = 'published' ORDER BY id"
  );
  return categories.map((category) => {
    const items = products.filter((product) => product.categoryId === category.id);
    return {
      ...category,
      buyerFit: (category.buyerFit || "").split("\n").map((item) => item.trim()).filter(Boolean),
      products: items,
      image: category.image || items[0]?.image || null,
      alt: category.alt || items[0]?.alt || category.title,
    };
  });
}
