export const SITE_NAME = "Ajrak Impex International";
export const DEFAULT_TITLE = "Ajrak Impex International | Import, Invest & Grow with Global Trade";
export const DEFAULT_DESCRIPTION =
  "A Karachi-based import-export company helping young professionals start, invest, and grow in global trade. No experience needed.";

export const DEFAULT_OG_IMAGE = {
  url: "/images/shipping-containers.jpg",
  alt: "Shipping containers at port for Ajrak Impex International",
};

export const DEFAULT_ARTICLE_OG_IMAGE = {
  url: "/images/og/default-og.jpg",
  alt: "Ajrak Impex International branded emblem",
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

/**
 * Resolve the canonical site URL with a guaranteed protocol so `new URL()` never throws.
 */
export function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

// WhatsApp, Facebook and X cannot open "localhost", so share previews silently fail
// when the live site was built without its real address. Warn about it loudly.
if (process.env.NODE_ENV === "production" && getSiteUrl().includes("localhost") && !globalThis.__siteUrlWarned) {
  globalThis.__siteUrlWarned = true;
  console.warn(
    "[seo] NEXT_PUBLIC_SITE_URL is not set, so og:image links point to localhost and social previews will be blank. Set it to your https:// address and rebuild."
  );
}

/**
 * Resolve a root-relative path or URL against the canonical site origin.
 */
export function toAbsoluteUrl(pathOrUrl = "/") {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return new URL(normalizedPath, `${getSiteUrl()}/`).toString();
}

function inferImageMimeType(url = "") {
  const cleanUrl = url.split("?")[0].toLowerCase();
  if (cleanUrl.endsWith(".png")) return "image/png";
  if (cleanUrl.endsWith(".webp")) return "image/webp";
  if (cleanUrl.endsWith(".jpg") || cleanUrl.endsWith(".jpeg")) return "image/jpeg";
  return undefined;
}

/**
 * Build consistent Next.js page metadata with canonical URL, Open Graph, and Twitter tags.
 */
export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = DEFAULT_OG_IMAGE.url,
  imageAlt = DEFAULT_OG_IMAGE.alt,
  imageWidth,
  imageHeight,
  imageType,
  type = "website",
  ogTitle,
  siteName = SITE_NAME,
  publishedTime,
  robots,
} = {}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const resolvedOgTitle = ogTitle || fullTitle;
  const resolvedUrl = toAbsoluteUrl(path);
  const resolvedImage = toAbsoluteUrl(image);
  const resolvedImageType = imageType || inferImageMimeType(resolvedImage);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      siteName,
      title: resolvedOgTitle,
      description,
      url: resolvedUrl,
      images: [
        {
          url: resolvedImage,
          // Some apps (older Facebook/LinkedIn crawlers) look for the https version
          ...(resolvedImage.startsWith("https://") ? { secureUrl: resolvedImage } : {}),
          alt: imageAlt,
          ...(imageWidth ? { width: imageWidth } : {}),
          ...(imageHeight ? { height: imageHeight } : {}),
          ...(resolvedImageType ? { type: resolvedImageType } : {}),
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description,
      images: [{ url: resolvedImage, alt: imageAlt }],
    },
    ...(robots ? { robots } : {}),
  };
}

/**
 * Build Open Graph & Twitter card metadata for individual Blog and News articles.
 */
export function buildArticleMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageType,
  publishedTime,
} = {}) {
  const usesDefaultImage = !image;
  const resolvedImage = image || DEFAULT_ARTICLE_OG_IMAGE.url;
  const resolvedImageAlt = imageAlt || (image ? title : DEFAULT_ARTICLE_OG_IMAGE.alt);

  return buildPageMetadata({
    title,
    description,
    path,
    image: resolvedImage,
    imageAlt: resolvedImageAlt,
    imageWidth: usesDefaultImage ? DEFAULT_ARTICLE_OG_IMAGE.width : imageWidth,
    imageHeight: usesDefaultImage ? DEFAULT_ARTICLE_OG_IMAGE.height : imageHeight,
    imageType: usesDefaultImage ? DEFAULT_ARTICLE_OG_IMAGE.type : imageType,
    type: "article",
    ogTitle: title,
    siteName: "Ajrak Impex",
    publishedTime,
  });
}

/**
 * Safely serialize JSON-LD for inline <script type="application/ld+json">.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
