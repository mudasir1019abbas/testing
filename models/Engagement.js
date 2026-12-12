import { query } from "@/lib/db";
import { toIso } from "@/lib/slug";

// Post keys look like "blog:my-slug" / "news:my-slug".
export const POST_KEY_RE = /^(blog|news):[a-z0-9][a-z0-9-]{0,120}$/;

// Like and comment counts for several posts at once (+ whether `userId` liked them).
export async function getEngagement(keys, userId = 0) {
  const result = Object.fromEntries(keys.map((key) => [key, { likes: 0, comments: 0, liked: false }]));
  if (!keys.length) return result;
  const marks = keys.map(() => "?").join(",");

  const likes = await query(`SELECT post_key AS postKey, COUNT(*) AS total FROM post_likes WHERE post_key IN (${marks}) GROUP BY post_key`, keys);
  const comments = await query(`SELECT post_key AS postKey, COUNT(*) AS total FROM post_comments WHERE post_key IN (${marks}) GROUP BY post_key`, keys);
  likes.forEach((row) => (result[row.postKey].likes = Number(row.total)));
  comments.forEach((row) => (result[row.postKey].comments = Number(row.total)));

  if (userId) {
    const mine = await query(`SELECT post_key AS postKey FROM post_likes WHERE user_id = ? AND post_key IN (${marks})`, [userId, ...keys]);
    mine.forEach((row) => (result[row.postKey].liked = true));
  }
  return result;
}

// Adds a like, or removes it when the user already liked the post.
export async function toggleLike(postKey, userId) {
  const removed = await query("DELETE FROM post_likes WHERE post_key = ? AND user_id = ?", [postKey, userId]);
  if (removed.affectedRows === 0) {
    await query("INSERT IGNORE INTO post_likes (post_key, user_id) VALUES (?, ?)", [postKey, userId]);
  }
  const { [postKey]: state } = await getEngagement([postKey], userId);
  return state;
}

export async function listComments(postKey) {
  const rows = await query(
    `SELECT c.id, c.user_id AS userId, u.name, c.body, c.created_at AS createdAt
       FROM post_comments c JOIN users u ON u.id = c.user_id
      WHERE c.post_key = ? ORDER BY c.id DESC LIMIT 200`,
    [postKey]
  );
  return rows.map((row) => ({ ...row, createdAt: toIso(row.createdAt) }));
}

export async function addComment(postKey, userId, body) {
  await query("INSERT INTO post_comments (post_key, user_id, body) VALUES (?, ?, ?)", [postKey, userId, body]);
}

export async function getComment(id) {
  const rows = await query("SELECT id, user_id AS userId FROM post_comments WHERE id = ? LIMIT 1", [id]);
  return rows[0] || null;
}

export async function deleteComment(id) {
  await query("DELETE FROM post_comments WHERE id = ?", [id]);
}
