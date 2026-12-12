import "server-only";
import crypto from "node:crypto";
import { query } from "@/lib/db";

// 6-digit email confirmation codes. Only a hash is stored. A code works once,
// expires after 10 minutes, and is locked after 5 wrong tries.
const MAX_ATTEMPTS = 5;

const hashCode = (userId, code) =>
  crypto.createHash("sha256").update(`${userId}:${code}:${process.env.JWT_SECRET}`).digest("hex");

// Makes a new code for the user (replacing any earlier one) and returns it so it can be emailed.
export async function createEmailCode(userId) {
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  await query(
    `INSERT INTO email_codes (user_id, code_hash, expires_at, attempts)
     VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 10 MINUTE), 0)
     ON DUPLICATE KEY UPDATE code_hash = VALUES(code_hash), expires_at = VALUES(expires_at), attempts = 0`,
    [userId, hashCode(userId, code)]
  );
  return code;
}

// true when the code is right (and then it is used up), false otherwise
export async function checkEmailCode(userId, code) {
  const rows = await query(
    "SELECT code_hash AS codeHash, attempts, expires_at > NOW() AS valid FROM email_codes WHERE user_id = ?",
    [userId]
  );
  const row = rows[0];
  if (!row || !row.valid || row.attempts >= MAX_ATTEMPTS) return false;

  const expected = Buffer.from(row.codeHash, "hex");
  const given = Buffer.from(hashCode(userId, code), "hex");
  if (!crypto.timingSafeEqual(expected, given)) {
    await query("UPDATE email_codes SET attempts = attempts + 1 WHERE user_id = ?", [userId]);
    return false;
  }
  await query("DELETE FROM email_codes WHERE user_id = ?", [userId]);
  return true;
}
