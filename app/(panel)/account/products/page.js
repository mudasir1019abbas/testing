import Link from "next/link";
import { connectDB } from "@/lib/db";
import { getPublicCatalog } from "@/models/Product";
import { PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Products | Ajrak Impex" };

export default async function AccountProducts() {
  await connectDB();
  const catalog = await getPublicCatalog();
  return (
    <>
      <PageHeader title="Products" subtitle="Pick a product to ask for a quote or a swatch." />
      <div className="space-y-8">
        {catalog.map((category) => (
          <section key={category.slug}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-navy-800">{category.title}</h2>
              <Link href={`/products/${category.slug}`} target="_blank" className="text-sm font-semibold text-slate-500 hover:underline">View on website</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {category.products.map((product) => (
                <div key={product.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  {product.image && <img src={product.image} alt={product.alt || product.title} loading="lazy" className="h-40 w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-semibold text-navy-800">{product.title}</h3>
                    <div className="mt-auto flex gap-2 pt-3 text-xs font-semibold">
                      <Link href={`/account/inquiries/new?product=${encodeURIComponent(product.title)}`} className="rounded-lg bg-maroon-700 px-3 py-2 text-white hover:bg-maroon-800">Request quote</Link>
                      <Link href={`/account/inquiries/new?type=swatch&product=${encodeURIComponent(product.title)}`} className="rounded-lg border border-slate-300 px-3 py-2 text-navy-800 hover:border-maroon-700">Request swatch</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
