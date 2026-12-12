import { getSiteUrl } from "@/lib/seo";
import { connection } from "next/server";
import { getCatalog } from "@/lib/catalog";
import { getCmsPosts } from "@/lib/content";
import { serviceDivisions, services } from "@/data/services";
import { newsArticles } from "@/data/news";
import { blogPosts } from "@/data/blogs";

const STATIC_LAST_MODIFIED = new Date("2026-11-29T00:00:00.000Z");

const staticRoutes = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/global-trade", changeFrequency: "monthly", priority: 0.8 },
  { path: "/how-we-work", changeFrequency: "monthly", priority: 0.8 },
  { path: "/team", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/news", changeFrequency: "weekly", priority: 0.8 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/models/trade-with-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/models/back-a-product", changeFrequency: "monthly", priority: 0.8 },
  { path: "/models/grow-with-us", changeFrequency: "monthly", priority: 0.8 },
];

// Reads the database (products, CMS blogs and news), so it is built on every request.
export default async function sitemap() {
  await connection();
  const productCategories = await getCatalog();
  const cmsBlogs = await getCmsPosts("blog");
  const cmsNews = await getCmsPosts("news");
  const siteUrl = getSiteUrl();

  const staticEntries = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  const productEntries = productCategories.map((category) => ({
    url: `${siteUrl}/products/${category.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const divisionEntries = serviceDivisions.map((division) => ({
    url: `${siteUrl}/services/${division.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const newsEntries = newsArticles.map((article) => {
    const parsed = Date.parse(article.date);
    return {
      url: `${siteUrl}/news/${article.slug}`,
      lastModified: Number.isNaN(parsed) ? STATIC_LAST_MODIFIED : new Date(parsed),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  const blogEntries = blogPosts
    .filter((post) => post.status === "published")
    .flatMap((post) => {
      const parsed = Date.parse(post.publishedAt || post.date);
      return ["en", "ur"].map((language) => ({
        url: `${siteUrl}/${language}/blog/${post.slug}`,
        lastModified: Number.isNaN(parsed) ? STATIC_LAST_MODIFIED : new Date(parsed),
        changeFrequency: "monthly",
        priority: 0.7,
      }));
    });

  const productItemEntries = productCategories.flatMap((category) =>
    category.products.map((product) => ({
      url: `${siteUrl}/products/${category.slug}/${product.slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.7,
    }))
  );

  const cmsEntries = [
    ...cmsBlogs.flatMap((post) =>
      (post.titleUr && post.contentUr ? ["en", "ur"] : ["en"]).map((language) => ({
        url: `${siteUrl}/${language}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      }))
    ),
    ...cmsNews.map((post) => ({
      url: `${siteUrl}/news/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];

  return [
    ...cmsEntries,
    ...staticEntries,
    ...productEntries,
    ...productItemEntries,
    ...divisionEntries,
    ...serviceEntries,
    ...newsEntries,
    ...blogEntries,
  ];
}
