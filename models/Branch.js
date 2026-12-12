import { query } from "@/lib/db";

export async function listBranches() {
  return query("SELECT id, name, city, address, phone, email FROM branches ORDER BY sort_order, id");
}

export async function getBranch(id) {
  const rows = await query("SELECT id, name, city, address, phone, email FROM branches WHERE id = ? LIMIT 1", [id]);
  return rows[0] || null;
}

export async function saveBranch(id, { name, city, address, phone, email }) {
  const values = [name, city, address, phone || null, email || null];
  if (id) {
    await query("UPDATE branches SET name = ?, city = ?, address = ?, phone = ?, email = ? WHERE id = ?", [...values, id]);
    return id;
  }
  const result = await query(
    "INSERT INTO branches (name, city, address, phone, email, sort_order) VALUES (?, ?, ?, ?, ?, (SELECT COALESCE(MAX(b.sort_order), 0) + 1 FROM branches b))",
    values
  );
  return result.insertId;
}

export async function deleteBranch(id) {
  await query("UPDATE users SET branch_id = NULL WHERE branch_id = ?", [id]);
  await query("DELETE FROM branches WHERE id = ?", [id]);
}
