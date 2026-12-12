import { query } from "@/lib/db";

// The home page banner is a single row (id = 1).
const COLUMNS =
  "message, link_label AS linkLabel, link_url AS linkUrl, image_url AS imageUrl, is_active AS isActive, updated_at AS updatedAt";

export async function getBanner() {
  const rows = await query(`SELECT ${COLUMNS} FROM home_banner WHERE id = 1`);
  const row = rows[0];
  if (!row) return null;
  return { ...row, isActive: Boolean(row.isActive) };
}

export async function saveBanner(data) {
  await query(
    `INSERT INTO home_banner (id, message, link_label, link_url, image_url, is_active)
     VALUES (1, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE message = VALUES(message), link_label = VALUES(link_label),
       link_url = VALUES(link_url), image_url = VALUES(image_url), is_active = VALUES(is_active)`,
    [data.message, data.linkLabel || null, data.linkUrl || null, data.imageUrl || null, data.isActive ? 1 : 0]
  );
}
