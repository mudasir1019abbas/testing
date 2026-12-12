import { query } from "@/lib/db";
import { isAdminUserId } from "@/lib/adminConfig";
import { int, toIso } from "@/lib/slug";
import { TERMS_VERSION } from "@/lib/terms";

// SQL version of the old Mongoose User model. A "user" here is a plain
// object: { id, name, email, createdAt, updatedAt } — plus passwordHash
// only when explicitly requested with { withHash: true } (login check).

function rowToUser(row, { withHash = false } = {}) {
  if (!row) return null;
  const user = {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company ?? null,
    phone: row.phone ?? null,
    status: row.status ?? "pending",
    branchId: row.branchId ?? null,
    emailVerifiedAt: row.emailVerifiedAt ?? null,
    termsVersion: row.termsVersion ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
  if (withHash) user.passwordHash = row.passwordHash;
  return user;
}

const COLUMNS =
  "id, name, email, company, phone, status, branch_id AS branchId, email_verified_at AS emailVerifiedAt, terms_version AS termsVersion, created_at AS createdAt, updated_at AS updatedAt";

export async function findUserByEmail(email, { withHash = false } = {}) {
  const columns = withHash ? `${COLUMNS}, password_hash AS passwordHash` : COLUMNS;
  const rows = await query(`SELECT ${columns} FROM users WHERE email = ? LIMIT 1`, [email]);
  return rowToUser(rows[0], { withHash });
}

export async function findUserById(id) {
  const rows = await query(`SELECT ${COLUMNS} FROM users WHERE id = ? LIMIT 1`, [id]);
  return rowToUser(rows[0]);
}

export async function createUser({ name, email, passwordHash, company, phone }) {
  const result = await query(
    "INSERT INTO users (name, email, password_hash, company, phone) VALUES (?, ?, ?, ?, ?)",
    [name, email, passwordHash, company || null, phone || null]
  );
  // Signing up means the user ticked the terms box (the API refuses sign-ups without it)
  await acceptTerms(result.insertId);
  return findUserById(result.insertId);
}

// Saves that the user accepted the current terms: the latest version on the user,
// plus one history row so we can show what was accepted and when.
export async function acceptTerms(userId, version = TERMS_VERSION) {
  await query("UPDATE users SET terms_accepted_at = NOW(), terms_version = ? WHERE id = ?", [version, userId]);
  await query("INSERT INTO terms_acceptances (user_id, version) VALUES (?, ?)", [userId, version]);
}

export async function userExistsByEmail(email) {
  const rows = await query("SELECT 1 AS found FROM users WHERE email = ? LIMIT 1", [email]);
  return rows.length > 0;
}

export async function getUserCount() {
  const rows = await query("SELECT COUNT(*) AS total FROM users");
  return Number(rows[0].total);
}

// Customer list for the admin panel (search + optional status filter).
export async function listCustomers({ search = "", status = "", limit = 20, offset = 0 }) {
  const where = [];
  const params = [];
  if (search) {
    where.push("(u.name LIKE ? OR u.email LIKE ? OR u.company LIKE ?)");
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) {
    where.push("u.status = ?");
    params.push(status);
  }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const countRows = await query(`SELECT COUNT(*) AS total FROM users u ${clause}`, params);
  const rows = await query(
    `SELECT u.id, u.name, u.email, u.company, u.phone, u.status, u.branch_id AS branchId, b.name AS branchName,
            u.created_at AS createdAt,
            (SELECT COUNT(*) FROM inquiries i WHERE i.user_id = u.id) AS inquiryCount
       FROM users u LEFT JOIN branches b ON b.id = u.branch_id ${clause}
      ORDER BY u.id DESC LIMIT ${int(limit, 20)} OFFSET ${int(offset)}`,
    params
  );
  return {
    total: Number(countRows[0].total),
    customers: rows.map((row) => ({
      ...row,
      isAdmin: isAdminUserId(row.id),
      inquiryCount: Number(row.inquiryCount),
      createdAt: toIso(row.createdAt),
    })),
  };
}

export async function updateCustomer(id, { status, branchId }) {
  await query("UPDATE users SET status = ?, branch_id = ? WHERE id = ?", [status, branchId || null, id]);
}

export async function countPendingCustomers() {
  const rows = await query("SELECT COUNT(*) AS total FROM users WHERE status = 'pending'");
  return Number(rows[0].total);
}

// Session cookies carry the user id as a string. Returns a positive
// integer id, or null for anything else (replaces mongoose.isValidObjectId).
export function parseUserId(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// Public shape; the admin flag is derived from the server-side ID allowlist.
export function toPublicUser(user) {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    company: user.company,
    status: user.status,
    isAdmin: isAdminUserId(user.id),
  };
}

export async function markEmailVerified(id) {
  await query("UPDATE users SET email_verified_at = COALESCE(email_verified_at, NOW()) WHERE id = ?", [id]);
}

export async function getPasswordHash(id) {
  const rows = await query("SELECT password_hash AS passwordHash FROM users WHERE id = ? LIMIT 1", [id]);
  return rows[0]?.passwordHash || null;
}

export async function setPasswordHash(id, passwordHash) {
  await query("UPDATE users SET password_hash = ? WHERE id = ?", [passwordHash, id]);
}
