import { notFound } from "next/navigation";
import BlogPostPage from "@/app/(site)/blogs/[slug]/page";
import { blogPosts, getLocalizedBlogBySlug } from "@/data/blogs";
import CmsArticle from "@/components/CmsArticle";
import { getCmsPost, getCmsPosts } from "@/lib/content";
import { getShareImage } from "@/lib/uploads";
import { buildArticleMetadata } from "@/lib/seo";

const languages = ["en", "ur"];

export async function generateStaticParams() {
  const slugs = [
    ...blogPosts.filter((post) => post.status === "published").map(({ slug }) => slug),
    ...(await getCmsPosts("blog")).map(({ slug }) => slug), // blogs from the admin panel
  ];
  return languages.flatMap((language) => slugs.map((slug) => ({ language, slug })));
}

// Share-preview tags for a blog written in the admin panel
async function getCmsMetadata(post, language) {
  const showUrdu = language === "ur" && post.titleUr && post.contentUr;
  const canonicalPath = `/${showUrdu ? "ur" : "en"}/blog/${post.slug}`;
  const image = await getShareImage(post.coverImage);
  const isSmallShareImage = image?.endsWith("-og.jpg");
  const metadata = buildArticleMetadata({
    title: showUrdu ? post.titleUr : post.titleEn,
    description: showUrdu ? post.excerptUr : post.excerptEn,
    path: canonicalPath,
    image,
    imageAlt: post.titleEn,
    imageWidth: isSmallShareImage ? 1200 : undefined,
    imageHeight: isSmallShareImage ? 630 : undefined,
    imageType: isSmallShareImage ? "image/jpeg" : undefined,
    publishedTime: post.publishedAt,
  });
  return {
    ...metadata,
    alternates: {
      canonical: canonicalPath,
      ...(post.titleUr && post.contentUr
        ? { languages: { en: `/en/blog/${post.slug}`, ur: `/ur/blog/${post.slug}` } }
        : {}),
    },
    ...(language === "ur" && !showUrdu ? { robots: { index: false, follow: true } } : {}),
  };
}

export async function generateMetadata({ params }) {
  const { language, slug } = await params;
  if (!languages.includes(language)) return {};

  const post = getLocalizedBlogBySlug(slug, language);
  if (!post) {
    const cmsPost = await getCmsPost("blog", slug);
    return cmsPost ? getCmsMetadata(cmsPost, language) : {};
  }

  const canonicalLanguage = post.translationFallback ? "en" : language;
  const canonicalPath = `/${canonicalLanguage}/blog/${post.slug}`;
  const leadImage = post.ogImage || post.cardImage || post.bannerImage || post.featureImage;
  const metadata = buildArticleMetadata({
    title: post.title,
    description: post.subtitle,
    path: canonicalPath,
    image: leadImage?.src,
    imageAlt: leadImage?.alt,
    imageWidth: leadImage?.width,
    imageHeight: leadImage?.height,
    imageType: leadImage?.type,
    publishedTime: post.publishedAt,
  });

  return {
    ...metadata,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en/blog/${post.slug}`,
        ur: `/ur/blog/${post.slug}`,
      },
    },
    ...(post.translationFallback ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function LocalizedBlogPostPage({ params }) {
  const { language, slug } = await params;
  if (!languages.includes(language)) notFound();

  // Not a built-in blog? Then it may have been written in the admin panel.
  if (!getLocalizedBlogBySlug(slug, language)) {
    const cmsPost = await getCmsPost("blog", slug);
    if (!cmsPost) notFound();
    return <CmsArticle post={cmsPost} type="blog" language={language} pagePath={`/${language}/blog/${slug}`} />;
  }

  return (
    <BlogPostPage
      params={Promise.resolve({ slug })}
      language={language}
      canonicalPath={`/${language}/blog/${slug}`}
    />
  );
}
