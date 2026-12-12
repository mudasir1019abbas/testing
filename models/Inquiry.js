import { query } from "@/lib/db";
import { int, toIso } from "@/lib/slug";

export const INQUIRY_TYPES = {
  quote: "Quote request",
  swatch: "Swatch request",
  catalog: "Catalog request",
  general: "General inquiry",
};
export const INQUIRY_STATUSES = ["pending", "sent", "replied", "closed"];

// "INQ-108" style reference shown to customers.
export const inquiryRef = (id) => `INQ-${String(id).padStart(3, "0")}`;

const COLUMNS = `i.id, i.user_id AS userId, u.name AS customerName, u.email AS customerEmail, u.company AS customerCompany,
  i.type, i.title, i.quantity, i.message, i.branch_id AS branchId, b.name AS branchName, b.city AS branchCity,
  i.status, i.admin_reply AS adminReply, i.created_at AS createdAt, i.updated_at AS updatedAt`;
const FROM = "FROM inquiries i JOIN users u ON u.id = i.user_id LEFT JOIN branches b ON b.id = i.branch_id";

const toInquiry = (row) =>
  row && { ...row, ref: inquiryRef(row.id), createdAt: toIso(row.createdAt), updatedAt: toIso(row.updatedAt) };

export async function listInquiries({ userId = 0, status = "", limit = 20, offset = 0 } = {}) {
  const where = [];
  const params = [];
  if (userId) {
    where.push("i.user_id = ?");
    params.push(userId);
  }
  if (status) {
    where.push("i.status = ?");
    params.push(status);
  }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const countRows = await query(`SELECT COUNT(*) AS total ${FROM} ${clause}`, params);
  const rows = await query(
    `SELECT ${COLUMNS} ${FROM} ${clause} ORDER BY i.id DESC LIMIT ${int(limit, 20)} OFFSET ${int(offset)}`,
    params
  );
  return { total: Number(countRows[0].total), inquiries: rows.map(toInquiry) };
}

export async function getInquiry(id) {
  const rows = await query(`SELECT ${COLUMNS} ${FROM} WHERE i.id = ? LIMIT 1`, [id]);
  return toInquiry(rows[0]);
}

export async function createInquiry({ userId, type, title, quantity, message, branchId }) {
  const result = await query(
    "INSERT INTO inquiries (user_id, type, title, quantity, message, branch_id) VALUES (?, ?, ?, ?, ?, ?)",
    [userId, type, title, quantity || null, message, branchId || null]
  );
  return getInquiry(result.insertId);
}

export async function updateInquiry(id, { status, adminReply }) {
  await query("UPDATE inquiries SET status = ?, admin_reply = ? WHERE id = ?", [status, adminReply || null, id]);
}

export async function inquiryStats(userId = 0) {
  const where = userId ? "WHERE user_id = ?" : "";
  const rows = await query(
    `SELECT COUNT(*) AS total, SUM(status = 'pending') AS pending, SUM(type = 'swatch') AS swatches,
            SUM(type = 'swatch' AND status IN ('sent','replied')) AS swatchesSent
       FROM inquiries ${where}`,
    userId ? [userId] : []
  );
  const row = rows[0];
  return {
    total: Number(row.total),
    pending: Number(row.pending || 0),
    swatches: Number(row.swatches || 0),
    swatchesSent: Number(row.swatchesSent || 0),
  };
}
