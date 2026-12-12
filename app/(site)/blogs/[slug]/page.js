import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { Arrow } from "@/components/Icons";
import { PageHero } from "@/components/UI";
import JsonLd from "@/components/JsonLd";
import PostActions from "@/components/PostActions";
import CommentsSection from "@/components/CommentsSection";
import BlogLocaleAttributes from "@/components/BlogLocaleAttributes";
import { notoNastaliqUrdu } from "@/lib/fonts";
import { blogPosts, getLocalizedBlogBySlug } from "@/data/blogs";
import { SITE_NAME, buildArticleMetadata, getSiteUrl } from "@/lib/seo";
import { getCmsPost } from "@/lib/content";

export function generateStaticParams() {
  return blogPosts
    .filter((post) => post.status === "published")
    .map(({ slug }) => ({ slug }));
}

const englishUi = {
  back: "Back to all blogs",
  readMore: "Read more",
  share: "Share",
  copied: "Link copied!",
  status: "Article link copied to clipboard.",
  language: "Language",
  english: "English",
  urdu: "اردو",
  khairpurAtAGlance: "Khairpur at a glance",
  dateVarieties: "Date varieties of Khairpur",
  variety: "Variety",
  character: "Character",
  bestUse: "Best use",
  dateExports: "Pakistan’s date exports",
  productionByProvince: "Pakistan’s date production by province (million tonnes)",
  exportProductionNote: "Production shown at the mid-point of the 0.54–0.65 M range",
  productionVsExports: "Production vs exports (tonnes)",
  mainDestinations: "Main destinations",
  challenges: "Challenges",
  opportunities: "Opportunities",
  syrupProcess: "How date syrup is made",
  syrupUses: "Where date syrup fits",
  syrupMarket: "Date syrup in the market",
  minRead: "min read",
};

function getArticleMetadata(post, path) {
  const leadImage = post.ogImage || post.cardImage || post.bannerImage || post.featureImage;
  const metadata = buildArticleMetadata({
    title: post.title_en,
    description: post.description_en,
    path,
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
      canonical: path,
      languages: {
        en: `/en/blog/${post.slug}`,
        ur: `/ur/blog/${post.slug}`,
      },
    },
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getLocalizedBlogBySlug(slug, "en");
  if (!post) return {};

  return getArticleMetadata(post, `/en/blog/${post.slug}`);
}

function SectionHeading({ children }) {
  return (
    <h2 className="mt-12 text-2xl font-extrabold text-navy-800 sm:text-3xl">
      {children}
      <span className="mt-2.5 block h-1 w-14 rounded bg-maroon-700" />
    </h2>
  );
}

function BlogContentBlocks({ blocks, language }) {
  const isUrdu = language === "ur";
  const listIndent = isUrdu ? "pr-6" : "pl-6";
  const tableAlignment = isUrdu ? "text-right" : "text-left";

  return (
    <div>
      {blocks.map((block) => (
        <section key={block.heading}>
          <SectionHeading>{block.heading}</SectionHeading>
          {block.paragraphs?.length > 0 && (
            <div className="mt-4 space-y-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}

          {block.stats?.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {block.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 border-t-4 border-t-maroon-700 bg-slate-50/70 p-4 shadow-sm"
                >
                  <b className="block text-2xl font-extrabold leading-tight text-navy-800">
                    {stat.value}
                  </b>
                  <span className="mt-1.5 block text-xs leading-5 text-slate-600">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {block.table && (
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className={`w-full min-w-[480px] border-collapse text-sm ${tableAlignment}`}>
                <thead>
                  <tr className="bg-navy-800 text-white">
                    {block.table.headers.map((header) => (
                      <th key={header} className="px-4 py-3 font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  {block.table.rows.map((row) => (
                    <tr key={row[0]} className="align-top">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-4 py-3 ${index === 0 ? "font-bold text-navy-800" : ""}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {block.steps?.length > 0 && (
            <ol className="mt-6 space-y-3">
              {block.steps.map((step, index) => (
                <li
                  key={step.title}
                  className={`relative rounded-xl border border-slate-200 bg-slate-50/70 py-4 shadow-sm ${
                    isUrdu ? "pl-5 pr-16" : "pl-16 pr-5"
                  }`}
                >
                  <span
                    className={`absolute top-3.5 grid h-8 w-8 place-items-center rounded-full bg-maroon-700 text-sm font-bold text-white ${
                      isUrdu ? "right-4" : "left-4"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <p className="text-base leading-7 text-slate-600">
                    <b className="text-navy-800">{step.title}</b>{" "}
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          )}

          {block.images?.length > 0 && (
            <div className="mt-6 space-y-5">
              {block.images.map((image) => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                >
                  <div
                    className="relative w-full"
                    style={{
                      aspectRatio:
                        image.width && image.height
                          ? `${image.width} / ${image.height}`
                          : "16 / 9",
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 896px, 100vw"
                      className="object-contain"
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="border-t border-slate-100 px-4 py-3 text-xs leading-5 text-slate-500 sm:px-6">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {block.items?.length > 0 && (
            <ul
              className={`mt-4 list-disc space-y-2 text-base leading-7 text-slate-600 ${listIndent}`}
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {block.note && (
            <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              {block.note}
            </p>
          )}
        </section>
      ))}
    </div>
  );
}

function DonutChart({ title, percent, display, primaryLabel, secondaryLabel, footnote }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-navy-800">
        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-maroon-700" aria-hidden="true" />
        {title}
      </h4>
      <div
        className="relative mx-auto my-2 grid h-40 w-40 place-items-center rounded-full"
        style={{
          background: `conic-gradient(#7a1c2a 0 ${percent}%, #14294f ${percent}% 100%)`,
        }}
        role="img"
        aria-label={`${title}: ${display} ${primaryLabel}`}
      >
        <div className="grid h-28 w-28 place-items-center rounded-full bg-white">
          <span className="text-2xl font-extrabold text-navy-800">{display}</span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-maroon-700" aria-hidden="true" />
          {primaryLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-navy-800" aria-hidden="true" />
          {secondaryLabel}
        </span>
      </div>
      {footnote && <p className="mt-2 text-center text-xs text-slate-500">{footnote}</p>}
    </div>
  );
}

function BarChartCard({ title, items, footnote, fullWidth = false }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${
        fullWidth ? "md:col-span-2" : ""
      }`}
    >
      <h4 className="mb-4 flex items-center gap-2 text-sm font-bold text-navy-800">
        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-maroon-700" aria-hidden="true" />
        {title}
      </h4>
      <div className="space-y-3 text-sm">
        {items.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-xs font-medium text-slate-600 sm:w-36 sm:text-sm">
              {item.name}
            </span>
            <div className="flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-4 rounded-full bg-gradient-to-r from-navy-800 to-maroon-700"
                style={{ width: `${item.width}%` }}
              />
            </div>
            <span className="w-14 shrink-0 text-right text-xs font-bold text-navy-800 sm:text-sm">
              {item.value}
            </span>
          </div>
        ))}
      </div>
      {footnote && <p className="mt-3 text-center text-xs text-slate-500">{footnote}</p>}
    </div>
  );
}

function BackToBlogsLink({ label, className = "" }) {
  return (
    <Link
      href="/blogs"
      className={`inline-flex items-center gap-2 text-sm font-semibold text-maroon-700 transition hover:gap-3 hover:text-maroon-800 ${className}`}
    >
      <Arrow className="h-4 w-4 rotate-180" />
      {label}
    </Link>
  );
}

export default async function BlogPostPage({
  params,
  language = "en",
  canonicalPath,
}) {
  const { slug } = await params;
  const post = getLocalizedBlogBySlug(slug, language);

  if (!post) {
    // A blog written in the admin panel lives at /en/blog/<slug>
    if (await getCmsPost("blog", slug)) redirect(`/en/blog/${slug}`);
    notFound();
  }

  const contentLanguage = post.contentLanguage;
  const ui = post.ui || englishUi;
  const pagePath = canonicalPath || `/en/blog/${post.slug}`;
  const languageLinks = {
    en: `/en/blog/${post.slug}`,
    ur: `/ur/blog/${post.slug}`,
  };
  const siteUrl = getSiteUrl();
  const parsedDate = Date.parse(post.publishedAt || post.date);
  const postImages = [post.bannerImage?.src, post.featureImage?.src]
    .filter(Boolean)
    .map((src) => `${siteUrl}${src}`);
  const displayDate =
    contentLanguage === "ur" && post.publishedAt
      ? new Intl.DateTimeFormat("ur-PK", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(`${post.publishedAt}T00:00:00Z`))
      : post.date;

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.subtitle,
    ...(Number.isNaN(parsedDate) ? {} : { datePublished: new Date(parsedDate).toISOString() }),
    ...(postImages.length ? { image: postImages } : {}),
    author: { "@type": "Organization", name: post.author || SITE_NAME, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}${pagePath}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${siteUrl}/blogs` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}${pagePath}` },
    ],
  };

  return (
    <>
      <BlogLocaleAttributes language={contentLanguage} />
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <div
        lang={contentLanguage}
        dir={contentLanguage === "ur" ? "rtl" : "ltr"}
        className={
          contentLanguage === "ur"
            ? `blog-urdu ${notoNastaliqUrdu.className}`
            : "blog-english"
        }
      >
      <PageHero title={post.title} text={post.subtitle} />

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <BackToBlogsLink label={ui.back} />
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-maroon-50 px-3 py-1 font-semibold text-maroon-700">
                {contentLanguage === "ur" ? post.category_ur : post.category}
              </span>
              <time className="text-slate-500">{displayDate}</time>
              {post.readTime && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500">
                    {contentLanguage === "ur"
                      ? `${post.readTime.match(/\d+/)?.[0] || ""} ${ui.minRead}`
                      : post.readTime}
                  </span>
                </>
              )}
              <PostActions
                postKey={`blog:${post.slug}`}
                path={pagePath}
                title={post.title}
                description={post.subtitle}
                variant="detail"
                labels={ui}
              />
            </div>
          </div>

          <nav
            aria-label={ui.language}
            className="mb-6 flex flex-wrap items-center gap-2 text-sm"
          >
            <span className="font-semibold text-slate-600">{ui.language}:</span>
            <Link
              href={languageLinks.en}
              hrefLang="en"
              lang="en"
              dir="ltr"
              className={`rounded-full border px-3 py-1.5 font-semibold transition ${
                contentLanguage === "en"
                  ? "border-maroon-700 bg-maroon-700 text-white"
                  : "border-slate-200 text-navy-800 hover:border-maroon-200 hover:bg-maroon-50"
              }`}
            >
              {ui.english}
            </Link>
            {!post.translationFallback && (
              <Link
                href={languageLinks.ur}
                hrefLang="ur"
                lang="ur"
                dir="rtl"
                className={`rounded-full border px-3 py-1.5 font-semibold transition ${
                  contentLanguage === "ur"
                    ? "border-maroon-700 bg-maroon-700 text-white"
                    : "border-slate-200 text-navy-800 hover:border-maroon-200 hover:bg-maroon-50"
                }`}
              >
                {ui.urdu}
              </Link>
            )}
          </nav>

          {post.translationFallback && (
            <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" lang="en" dir="ltr">
              The Urdu translation is not available yet.{" "}
              <Link href={languageLinks.en} className="font-semibold underline">
                Read the English version
              </Link>
              .
            </p>
          )}

          {post.bannerImage && (
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div
                className="relative w-full bg-slate-100"
                style={{
                  aspectRatio:
                    post.bannerImage.width && post.bannerImage.height
                      ? `${post.bannerImage.width} / ${post.bannerImage.height}`
                      : "16 / 9",
                }}
              >
                <Image
                  src={post.bannerImage.src}
                  alt={post.bannerAlt || post.bannerImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              {post.bannerImage.caption && (
                <figcaption className="border-t border-slate-100 px-4 py-3 text-xs leading-5 text-slate-500 sm:px-6">
                  {post.bannerCaption || post.bannerImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          {post.contentType === "blocks" ? (
            <BlogContentBlocks blocks={post.blocks} language={contentLanguage} />
          ) : (
            <>
          {post.introSections?.map((section) => (
            <section key={section.heading}>
              <SectionHeading>{section.heading}</SectionHeading>
              <div className="mt-4 space-y-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section>
            <SectionHeading>{ui.khairpurAtAGlance}</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {post.khairpurStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 border-t-4 border-t-maroon-700 bg-slate-50/70 p-4 shadow-sm"
                >
                  <b className="block text-2xl font-extrabold leading-tight text-navy-800">
                    {stat.value}
                  </b>
                  <span className="mt-1.5 block text-xs leading-5 text-slate-600">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <BarChartCard
                title={ui.productionByProvince}
                items={post.provinceProduction}
                fullWidth
              />
              {post.khairpurShareDonuts.map((donut) => (
                <DonutChart key={donut.title} {...donut} />
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">{post.khairpurNote}</p>
          </section>

          <section>
            <SectionHeading>{ui.dateVarieties}</SectionHeading>
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className={`w-full min-w-[560px] border-collapse text-sm ${contentLanguage === "ur" ? "text-right" : "text-left"}`}>
                <thead>
                  <tr className="bg-navy-800 text-white">
                    <th className="px-4 py-3 font-semibold">{ui.variety}</th>
                    <th className="px-4 py-3 font-semibold">{ui.character}</th>
                    <th className="px-4 py-3 font-semibold">{ui.bestUse}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  {post.varieties.map((row) => (
                    <tr key={row.name} className="align-top">
                      <td className="px-4 py-3 font-bold text-navy-800">{row.name}</td>
                      <td className="px-4 py-3">{row.character}</td>
                      <td className="px-4 py-3">{row.bestUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">{post.varietiesNote}</p>
          </section>

          <section>
            <SectionHeading>{ui.dateExports}</SectionHeading>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.exportsIntro}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {post.exportStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 border-t-4 border-t-maroon-700 bg-slate-50/70 p-4 shadow-sm"
                >
                  <b className="block text-2xl font-extrabold leading-tight text-navy-800">
                    {stat.value}
                  </b>
                  <span className="mt-1.5 block text-xs leading-5 text-slate-600">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <DonutChart {...post.exportSplitDonut} />
              <BarChartCard
                title={ui.productionVsExports}
                items={post.productionVsExports}
                footnote={ui.exportProductionNote}
              />
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">{post.exportsNote}</p>

            <h3 className="mt-8 text-lg font-bold text-navy-800">{ui.mainDestinations}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.destinations.map((dest) => (
                <span
                  key={dest}
                  className="rounded-full border border-maroon-100 bg-maroon-50 px-4 py-1.5 text-sm font-semibold text-maroon-700"
                >
                  {dest}
                </span>
              ))}
            </div>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.destinationsIntro}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm">
                <h3 className="text-base font-bold text-navy-800">{ui.challenges}</h3>
                <ul className={`mt-2.5 list-disc space-y-1.5 text-sm leading-6 text-slate-600 ${contentLanguage === "ur" ? "pr-5" : "pl-5"}`}>
                  {post.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm">
                <h3 className="text-base font-bold text-navy-800">{ui.opportunities}</h3>
                <ul className={`mt-2.5 list-disc space-y-1.5 text-sm leading-6 text-slate-600 ${contentLanguage === "ur" ? "pr-5" : "pl-5"}`}>
                  {post.opportunities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.valueAdditionSummary}
            </p>
          </section>

          <section>
            <SectionHeading>{ui.syrupProcess}</SectionHeading>
            <ol className="mt-6 space-y-3">
              {post.processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className={`relative rounded-xl border border-slate-200 bg-slate-50/70 py-4 shadow-sm ${
                    contentLanguage === "ur" ? "pl-5 pr-16" : "pl-16 pr-5"
                  }`}
                >
                  <span className={`absolute top-3.5 grid h-8 w-8 place-items-center rounded-full bg-maroon-700 text-sm font-bold text-white ${contentLanguage === "ur" ? "right-4" : "left-4"}`}>
                    {index + 1}
                  </span>
                  <p className="text-base leading-7 text-slate-600">
                    <b className="text-navy-800">{step.title}</b> {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <SectionHeading>{ui.syrupUses}</SectionHeading>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.culinaryText}
            </p>
          </section>

          <section>
            <SectionHeading>{ui.syrupMarket}</SectionHeading>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {post.marketText}
            </p>

            {post.featureImage && (
              <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-video w-full bg-slate-100">
                  <Image
                    src={post.featureImage.src}
                    alt={contentLanguage === "ur" ? post.featureAlt : post.featureImage.alt}
                    fill
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="object-cover"
                  />
                </div>
                {post.featureImage.caption && (
                  <figcaption className="border-t border-slate-100 px-4 py-3 text-xs leading-5 text-slate-500 sm:px-6">
                    {contentLanguage === "ur"
                      ? post.featureCaption
                      : post.featureImage.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
            </>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <BackToBlogsLink label={ui.back} />
            <PostActions
              postKey={`blog:${post.slug}`}
              path={pagePath}
              title={post.title}
              description={post.subtitle}
              variant="detail"
              labels={ui}
            />
          </div>

          <CommentsSection postKey={`blog:${post.slug}`} />
        </div>
      </article>
      </div>
    </>
  );
}
