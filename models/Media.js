import { query } from "@/lib/db";
import { int, toIso } from "@/lib/slug";

const COLUMNS = "id, filename, url, og_url AS ogUrl, size, created_at AS createdAt";
const toMedia = (row) => row && { ...row, createdAt: toIso(row.createdAt) };

export async function listMedia({ limit = 24, offset = 0 } = {}) {
  const countRows = await query("SELECT COUNT(*) AS total FROM media");
  const rows = await query(`SELECT ${COLUMNS} FROM media ORDER BY id DESC LIMIT ${int(limit, 24)} OFFSET ${int(offset)}`);
  return { total: Number(countRows[0].total), items: rows.map(toMedia) };
}

export async function getMedia(id) {
  const rows = await query(`SELECT ${COLUMNS} FROM media WHERE id = ? LIMIT 1`, [id]);
  return toMedia(rows[0]);
}

export async function createMedia({ filename, url, ogUrl, size }) {
  const result = await query("INSERT INTO media (filename, url, og_url, size) VALUES (?, ?, ?, ?)", [filename, url, ogUrl, size]);
  return getMedia(result.insertId);
}

export async function deleteMedia(id) {
  await query("DELETE FROM media WHERE id = ?", [id]);
}
