import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { getBanner } from "@/models/Banner";

// Returns the banner only when it is switched on and has a message.
// Cached until an admin saves it (see refreshBanner in lib/refresh.js).
export async function getHomeBanner() {
  "use cache";
  cacheTag("banner");
  cacheLife("hours");
  try {
    await connectDB();
    const banner = await getBanner();
    if (!banner || !banner.isActive || !banner.message) return null;
    return {
      message: banner.message,
      linkLabel: banner.linkLabel || "",
      linkUrl: banner.linkUrl || "",
      imageUrl: banner.imageUrl || "",
      updatedAt: String(banner.updatedAt),
    };
  } catch (err) {
    console.error("[banner] could not load:", err.message);
    return null;
  }
}
