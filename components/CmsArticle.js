import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PostActions from "@/components/PostActions";
import CommentsSection from "@/components/CommentsSection";
import BlogLocaleAttributes from "@/components/BlogLocaleAttributes";
import { notoNastaliqUrdu } from "@/lib/fonts";
import { dayMonthYear } from "@/lib/content";
import { renderCaptions } from "@/lib/captions";
import { renderCharts } from "@/lib/chartHtml";
import { readTime } from "@/lib/sanitize";
import { SITE_NAME, getSiteUrl } from "@/lib/seo";

// Article page for a blog or news written in the admin panel.
//   post:     row from the `posts` table
//   type:     "blog" | "news"
//   language: "en" | "ur" (Urdu is shown only when the post has Urdu text)
export default function CmsArticle({ post, type, language = "en", pagePath }) {
  const showUrdu = language === "ur" && post.titleUr && post.contentUr;
  const title = showUrdu ? post.titleUr : post.titleEn;
  const excerpt = showUrdu ? post.excerptUr : post.excerptEn;
  const html = showUrdu ? post.contentUr : post.contentEn;
  const hasUrdu = Boolean(post.titleUr && post.contentUr);

  const backHref = type === "blog" ? "/blogs" : "/news";
  const backLabel = type === "blog" ? "Back to Insights" : "Back to all articles";
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": type === "blog" ? "BlogPosting" : "NewsArticle",
    headline: title,
    description: excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    ...(post.coverImage ? { image: [`${siteUrl}${post.coverImage}`] } : {}),
    author: { "@type": "Organization", name: post.author || SITE_NAME, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}${pagePath}`,
  };

  const actions = (
    <PostActions
      postKey={`${type}:${post.slug}`}
      path={pagePath}
      title={title}
      description={excerpt}
      variant="detail"
    />
  );

  return (
    <>
      {showUrdu && <BlogLocaleAttributes language="ur" />}
      <JsonLd data={jsonLd} />

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-maroon-700 transition hover:gap-3 hover:text-maroon-800"
          >
            <Arrow className="h-4 w-4 rotate-180" />
            {backLabel}
          </Link>

          <div
            lang={showUrdu ? "ur" : "en"}
            dir={showUrdu ? "rtl" : "ltr"}
            className={showUrdu ? notoNastaliqUrdu.className : ""}
          >
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-navy-800 sm:text-4xl sm:leading-tight">
              {title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500" dir="ltr">
              {post.tag && (
                <span className="rounded-full bg-maroon-50 px-3 py-1 font-semibold text-maroon-700">{post.tag}</span>
              )}
              <time dateTime={post.publishedAt}>{dayMonthYear(post.publishedAt)}</time>
              <span aria-hidden="true" className="h-4 w-px bg-maroon-700/40" />
              <span>By {post.author}</span>
              <span aria-hidden="true" className="h-4 w-px bg-maroon-700/40" />
              <span>{readTime(html)}</span>
            </div>

            {hasUrdu && type === "blog" && (
              <nav aria-label="Language" className="mt-4 flex gap-2 text-sm" dir="ltr">
                <Link
                  href={`/en/blog/${post.slug}`}
                  className={`rounded-full border px-3 py-1.5 font-semibold ${
                    !showUrdu ? "border-maroon-700 bg-maroon-700 text-white" : "border-slate-200 text-navy-800 hover:bg-maroon-50"
                  }`}
                >
                  English
                </Link>
                <Link
                  href={`/ur/blog/${post.slug}`}
                  lang="ur"
                  className={`rounded-full border px-3 py-1.5 font-semibold ${
                    showUrdu ? "border-maroon-700 bg-maroon-700 text-white" : "border-slate-200 text-navy-800 hover:bg-maroon-50"
                  }`}
                >
                  اردو
                </Link>
              </nav>
            )}

            <div className="mt-5" dir="ltr">{actions}</div>

            {post.coverImage && (
              <div className="relative mt-6 aspect-video overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={post.coverImage}
                  alt={title}
                  fill
                  priority
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            {/* The HTML was cleaned (lib/sanitize.js) when the admin saved the post */}
            <div className="article-body mt-8" dangerouslySetInnerHTML={{ __html: renderCaptions(renderCharts(html)) }} />
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-800">Questions on customs or sourcing?</h2>
              <p className="mt-1 text-sm text-slate-600">Our team is happy to help with your next shipment.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-800"
            >
              Contact us
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-semibold text-maroon-700 transition hover:gap-3">
              <Arrow className="h-4 w-4 rotate-180" />
              {backLabel}
            </Link>
            {actions}
          </div>

          <CommentsSection postKey={`${type}:${post.slug}`} />
        </div>
      </article>
    </>
  );
}
