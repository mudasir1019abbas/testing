import "server-only";
import { connectDB } from "@/lib/db";
import { getSessionUserId } from "@/lib/session";
import { findUserById, parseUserId } from "@/models/User";
import { isAdminUserId } from "@/lib/adminConfig";

// The signed-in user (from the session cookie), or null for visitors.
export async function getCurrentUser() {
  const userId = parseUserId(await getSessionUserId());
  if (!userId) return null;
  await connectDB();
  const user = await findUserById(userId);
  return user ? { ...user, isAdmin: isAdminUserId(user.id) } : null;
}
