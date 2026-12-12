import { query } from "@/lib/db";

export async function createContactMessage({
  name,
  email,
  phone,
  subject,
  message,
  user,
}) {
  await query(
    "INSERT INTO `contactMessages` (name, email, phone, subject, message, user_id) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email ?? null, phone ?? null, subject, message, user ?? null]
  );
}

// ---- used by the admin panel ----
export async function listContactMessages({ limit = 20, offset = 0 } = {}) {
  const countRows = await query("SELECT COUNT(*) AS total FROM `contactMessages`");
  const rows = await query(
    `SELECT id, name, email, phone, subject, message, status, created_at AS createdAt
       FROM \`contactMessages\` ORDER BY id DESC LIMIT ${Math.floor(Number(limit)) || 20} OFFSET ${Math.floor(Number(offset)) || 0}`
  );
  return {
    total: Number(countRows[0].total),
    messages: rows.map((row) => ({ ...row, createdAt: new Date(row.createdAt).toISOString() })),
  };
}

export async function setContactMessageStatus(id, status) {
  await query("UPDATE `contactMessages` SET status = ? WHERE id = ?", [status, id]);
}

export async function countNewContactMessages() {
  const rows = await query("SELECT COUNT(*) AS total FROM `contactMessages` WHERE status = 'new'");
  return Number(rows[0].total);
}
