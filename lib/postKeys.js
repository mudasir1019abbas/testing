import "server-only";
import { getBlogBySlug } from "@/data/blogs";
import { newsArticles } from "@/data/news";
import { getPublishedPost } from "@/models/Post";
import { POST_KEY_RE } from "@/models/Engagement";

// Likes and comments are stored against a key such as "blog:my-slug".
// This checks the key is well formed and the article really exists.
export async function postExists(key) {
  if (!POST_KEY_RE.test(key)) return false;
  const [type, slug] = key.split(":");
  if (type === "blog" && getBlogBySlug(slug)?.status === "published") return true;
  if (type === "news" && newsArticles.some((article) => article.slug === slug)) return true;
  return Boolean(await getPublishedPost(type, slug));
}
