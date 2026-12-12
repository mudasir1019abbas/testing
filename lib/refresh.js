import "server-only";
import { revalidateTag } from "next/cache";

// The public website caches products and posts. Call these after an admin change
// so visitors see the update on their next page load.
export const refreshCatalog = () => revalidateTag("catalog", { expire: 0 });
export const refreshPosts = () => revalidateTag("posts", { expire: 0 });
export const refreshBanner = () => revalidateTag("banner", { expire: 0 });
