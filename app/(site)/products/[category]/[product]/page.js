import Link from "next/link";
import { notFound } from "next/navigation";
import ImageBox from "@/components/ImageBox";
import JsonLd from "@/components/JsonLd";
import { Arrow, Container, FileCheck, Globe, Truck } from "@/components/Icons";
import { Button, PageHero } from "@/components/UI";
import { getAllProductParams, getProductBySlugs } from "@/lib/catalog";
import { SITE_NAME, buildPageMetadata, getSiteUrl } from "@/lib/seo";

// Products added in the admin panel are rendered the first time they are visited.
export async function generateStaticParams() {
  return getAllProductParams();
}

export async function generateMetadata({ params }) {
  const { category: categorySlug, product: productSlug } = await params;
  const match = await getProductBySlugs(categorySlug, productSlug);
  if (!match) return {};

  const { category, product } = match;
  return buildPageMetadata({
    title: `${product.title} — ${category.title}`,
    description: `${product.title} in ${category.title}. ${category.overview}`,
    path: `/products/${category.slug}/${product.slug}`,
    image: product.image,
    imageAlt: product.alt,
  });
}

export default async function ProductDetailPage({ params }) {
  const { category: categorySlug, product: productSlug } = await params;
  const match = await getProductBySlugs(categorySlug, productSlug);

  if (!match) notFound();

  const { category, product } = match;
  const relatedProducts = category.products.filter((item) => item.slug !== product.slug);
  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl}/products/${category.slug}/${product.slug}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: category.overview,
    image: product.image,
    category: category.title,
    brand: { "@type": "Brand", name: SITE_NAME },
    url: productUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
        item: `${siteUrl}/products/${category.slug}`,
      },
      { "@type": "ListItem", position: 4, name: product.title, item: productUrl },
    ],
  };

  return (
    <>
      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <PageHero title={product.title} text={category.description} />

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <Link
              href={`/products/${category.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-maroon-700 transition hover:gap-3 hover:text-maroon-800"
            >
              <Arrow className="h-4 w-4 rotate-180" />
              Back to {category.title}
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-slate-600 transition hover:text-maroon-700"
            >
              All products
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <ImageBox
                  src={product.image}
                  alt={product.alt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  fill
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div>
              <span className="inline-block rounded-full bg-maroon-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-maroon-700">
                {category.title}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-navy-800 sm:text-3xl">
                {product.title}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">{category.overview}</p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Specifications, minimum order quantities, pricing, and delivery timelines are confirmed for each order before proceeding.
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-800">
                  <Globe className="h-4 w-4 text-maroon-700" />
                  Sourcing &amp; Logistics
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{category.corridor}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  <li className="flex gap-2">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" />
                    Freight planning for the agreed route
                  </li>
                  <li className="flex gap-2">
                    <FileCheck className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" />
                    Import and shipment documentation coordination
                  </li>
                  <li className="flex gap-2">
                    <Container className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" />
                    Customs-clearance coordination through Karachi
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Suitable for
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {category.buyerFit.map((buyer) => (
                    <span
                      key={buyer}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-800"
                    >
                      {buyer}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact">
                  Request a Quotation <Arrow className="h-4 w-4" />
                </Button>
                <Button href={`/products/${category.slug}`} variant="outline">
                  View {category.title}
                </Button>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-14 border-t border-slate-100 pt-10">
              <h3 className="text-xl font-extrabold text-navy-800">
                More in {category.title}
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${category.slug}/${item.slug}`}
                    className="group flex items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <ImageBox
                        src={item.image}
                        alt={item.alt}
                        sizes="96px"
                        fill
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-navy-800 group-hover:text-maroon-700">
                        {item.title}
                      </h4>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-maroon-700">
                        View product <Arrow className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
