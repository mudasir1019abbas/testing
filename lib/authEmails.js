import "server-only";
import crypto from "node:crypto";
import { getSiteUrl } from "@/lib/seo";
import { sendMail } from "@/lib/mail";
import { signActionToken } from "@/lib/jwt";
import { createEmailCode } from "@/lib/emailCode";

// Email confirmation: a 6-digit code (valid 10 minutes) and a link (valid 24 hours).
// The user can use either one.
export async function sendVerificationEmail(user) {
  const code = await createEmailCode(user.id);
  const token = await signActionToken(user.id, "verify-email", 60 * 24);
  const link = `${getSiteUrl()}/verify-email?token=${token}`;
  await sendMail({
    to: user.email,
    subject: `${code} is your Ajrak Impex confirmation code`,
    text: `Hello ${user.name},\n\nYour confirmation code is: ${code}\nIt is valid for 10 minutes. Type it on the sign-up page to activate your account.\n\nOr open this link instead (valid for 24 hours):\n${link}\n\nIf you did not create an account, you can ignore this email.`,
  });
}

// A short fingerprint of the password hash. The reset link stops working once the password changes.
export function passwordFingerprint(passwordHash) {
  return crypto.createHash("sha256").update(passwordHash).digest("hex").slice(0, 16);
}

// Password reset link (valid 30 minutes)
export async function sendPasswordResetEmail(user, passwordHash) {
  const token = await signActionToken(user.id, "reset-password", 30, { fp: passwordFingerprint(passwordHash) });
  const link = `${getSiteUrl()}/reset-password?token=${token}`;
  await sendMail({
    to: user.email,
    subject: "Reset your Ajrak Impex password",
    text: `Hello ${user.name},\n\nUse this link to choose a new password (valid for 30 minutes):\n${link}\n\nIf you did not ask for a reset, you can ignore this email. Your password will not change.`,
  });
}
