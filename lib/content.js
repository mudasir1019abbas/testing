import { cacheLife, cacheTag } from "next/cache";
import { blogPosts } from "@/data/blogs";
import { newsArticles } from "@/data/news";
import { connectDB } from "@/lib/db";
import { getPublishedPost, listPublishedPosts } from "@/models/Post";
import { readTime } from "@/lib/sanitize";
import { thumbUrlFor } from "@/lib/uploads";

// Blogs and news written in the admin panel (MySQL). Cached, and the admin panel
// clears the cache ("posts" tag) whenever something is saved.
async function readPosts(type) {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  await connectDB();
  return listPublishedPosts(type); // an error here is not cached
}

async function readPost(type, slug) {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  await connectDB();
  return (await getPublishedPost(type, slug)) || null;
}

// The website must still work when the database is down: built-in articles remain.
export async function getCmsPosts(type) {
  try {
    return await readPosts(type);
  } catch (err) {
    console.error(`[content] could not load ${type} posts:`, err.message);
    return [];
  }
}

export async function getCmsPost(type, slug) {
  try {
    return await readPost(type, slug);
  } catch (err) {
    console.error(`[content] could not load ${type} "${slug}":`, err.message);
    return null;
  }
}

const monthYear = (value) => new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(value));
const dayMonthYear = (value) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
export { monthYear, dayMonthYear };

// Blog cards for /blogs: built-in blogs + blogs from the admin panel, newest first.
export async function getBlogCards() {
  const builtIn = blogPosts
    .filter((post) => post.status === "published")
    .map(({ slug, tag, title_en, description_en, title_ur, description_ur, date, readTime, cardImage, publishedAt }) => ({
      slug, tag, title_en, description_en, title_ur, description_ur, date, readTime, cardImage, publishedAt, hasUrdu: true,
    }));

  const fromCms = (await getCmsPosts("blog")).map((post) => ({
    slug: post.slug,
    tag: post.tag || "Blog",
    title_en: post.titleEn,
    description_en: post.excerptEn,
    title_ur: post.titleUr || "",
    description_ur: post.excerptUr || "",
    date: dayMonthYear(post.publishedAt),
    readTime: readTime(post.contentEn),
    cardImage: post.coverImage ? { src: post.coverImage, thumb: thumbUrlFor(post.coverImage), alt: post.titleEn } : null,
    publishedAt: post.publishedAt,
    hasUrdu: Boolean(post.titleUr && post.contentUr),
  }));

  return [...fromCms, ...builtIn].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
}

// News list for /news: built-in news + news from the admin panel, newest first.
export async function getNewsSummaries() {
  const builtIn = newsArticles.map(({ slug, title, date, tag, text, images }) => ({
    slug, title, date, tag, text, image: images?.[0], time: Date.parse(date) || 0,
  }));

  const fromCms = (await getCmsPosts("news")).map((post) => ({
    slug: post.slug,
    title: post.titleEn,
    date: dayMonthYear(post.publishedAt),
    tag: post.tag || "News",
    text: post.excerptEn,
    image: post.coverImage ? { src: post.coverImage, alt: post.titleEn } : undefined,
    time: Date.parse(post.publishedAt) || 0,
  }));

  return [...fromCms, ...builtIn].sort((a, b) => b.time - a.time).map(({ time, ...item }) => item);
}
