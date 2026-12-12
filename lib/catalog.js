import { cacheLife, cacheTag } from "next/cache";
import staticCategories from "@/data/products";
import { connectDB } from "@/lib/db";
import { getPublicCatalog } from "@/models/Product";

// Products and categories shown on the public website.
// They come from MySQL (edited in the admin panel). The first time they are read they
// are cached, and the admin panel clears the cache ("catalog" tag) after every change.
// If the database cannot be reached, the original list in data/products.js is used,
// so the website keeps working.
async function readCatalog() {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");
  await connectDB();
  return getPublicCatalog(); // an error here is not cached
}

export async function getCatalog() {
  try {
    const catalog = await readCatalog();
    if (catalog.length) return catalog;
  } catch (err) {
    console.error("[catalog] database unavailable, using built-in products:", err.message);
  }
  return staticCategories;
}

export async function getCategoryBySlug(slug) {
  return (await getCatalog()).find((category) => category.slug === slug);
}

export async function getProductBySlugs(categorySlug, productSlug) {
  const category = await getCategoryBySlug(categorySlug);
  const product = category?.products.find((item) => item.slug === productSlug);
  return product ? { category, product } : null;
}

export async function getAllProductParams() {
  const catalog = await getCatalog();
  return catalog.flatMap((category) =>
    category.products.map((product) => ({ category: category.slug, product: product.slug }))
  );
}
