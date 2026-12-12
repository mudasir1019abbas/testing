import { query } from "@/lib/db";
import { int, toIso } from "@/lib/slug";

const COLUMNS = `id, type, slug, title_en AS titleEn, excerpt_en AS excerptEn, content_en AS contentEn,
  title_ur AS titleUr, excerpt_ur AS excerptUr, content_ur AS contentUr, tag, author,
  cover_image AS coverImage, status, published_at AS publishedAt, created_at AS createdAt, updated_at AS updatedAt`;

const toPost = (row) =>
  row && {
    ...row,
    publishedAt: toIso(row.publishedAt),
    createdAt: toIso(row.createdAt),
    updatedAt: toIso(row.updatedAt),
  };

// Admin list (drafts included). status: "" = all.
export async function listPosts({ type, search = "", status = "", limit = 20, offset = 0 }) {
  const where = ["type = ?"];
  const params = [type];
  if (search) {
    where.push("title_en LIKE ?");
    params.push(`%${search}%`);
  }
  if (status) {
    where.push("status = ?");
    params.push(status);
  }
  const clause = where.join(" AND ");
  const countRows = await query(`SELECT COUNT(*) AS total FROM posts WHERE ${clause}`, params);
  const rows = await query(
    `SELECT ${COLUMNS} FROM posts WHERE ${clause} ORDER BY COALESCE(published_at, created_at) DESC, id DESC
      LIMIT ${int(limit, 20)} OFFSET ${int(offset)}`,
    params
  );
  return { total: Number(countRows[0].total), posts: rows.map(toPost) };
}

export async function getPost(id) {
  const rows = await query(`SELECT ${COLUMNS} FROM posts WHERE id = ? LIMIT 1`, [id]);
  return toPost(rows[0]);
}

export async function getPublishedPost(type, slug) {
  const rows = await query(
    `SELECT ${COLUMNS} FROM posts WHERE type = ? AND slug = ? AND status = 'published' LIMIT 1`,
    [type, slug]
  );
  return toPost(rows[0]);
}

export async function listPublishedPosts(type) {
  const rows = await query(
    `SELECT ${COLUMNS} FROM posts WHERE type = ? AND status = 'published' ORDER BY published_at DESC, id DESC`,
    [type]
  );
  return rows.map(toPost);
}

export async function countPosts(type) {
  const rows = await query("SELECT COUNT(*) AS total FROM posts WHERE type = ?", [type]);
  return Number(rows[0].total);
}

export async function savePost(id, data) {
  const values = [
    data.type, data.slug, data.titleEn, data.excerptEn, data.contentEn,
    data.titleUr || null, data.excerptUr || null, data.contentUr || null,
    data.tag, data.author, data.coverImage || null, data.status,
  ];
  if (id) {
    // The publish date is set the first time a post is published and then kept.
    await query(
      `UPDATE posts SET type = ?, slug = ?, title_en = ?, excerpt_en = ?, content_en = ?, title_ur = ?, excerpt_ur = ?,
         content_ur = ?, tag = ?, author = ?, cover_image = ?, status = ?,
         published_at = IF(? = 'published', COALESCE(published_at, NOW()), published_at)
       WHERE id = ?`,
      [...values, data.status, id]
    );
    return id;
  }
  const result = await query(
    `INSERT INTO posts (type, slug, title_en, excerpt_en, content_en, title_ur, excerpt_ur, content_ur, tag, author, cover_image, status, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, IF(? = 'published', NOW(), NULL))`,
    [...values, data.status]
  );
  return result.insertId;
}

export async function deletePost(id) {
  await query("DELETE FROM posts WHERE id = ?", [id]);
}

export async function slugTaken(type, slug, exceptId = 0) {
  const rows = await query("SELECT 1 AS taken FROM posts WHERE type = ? AND slug = ? AND id <> ? LIMIT 1", [type, slug, exceptId]);
  return rows.length > 0;
}

// Posts created per day for the dashboard chart.
export async function dailyPostCounts(days) {
  const rows = await query(
    `SELECT type, DATE_FORMAT(COALESCE(published_at, created_at), '%Y-%m-%d') AS day, COUNT(*) AS total
       FROM posts WHERE COALESCE(published_at, created_at) >= DATE_SUB(CURDATE(), INTERVAL ${int(days, 30)} DAY)
      GROUP BY type, day`
  );
  return rows.map((row) => ({ ...row, total: Number(row.total) }));
}
