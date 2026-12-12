import Link from "next/link";
import { connectDB } from "@/lib/db";
import { listProducts } from "@/models/Product";
import { Badge, EmptyRow, PAGE_SIZE, PageHeader, Pagination, SearchBar, StatusBadge, TableWrap, Td, Th, formatDate, pageNumber, primaryLink } from "@/components/panel/PanelUI";

export const metadata = { title: "Products | Ajrak Impex Admin" };

export default async function AdminProducts({ searchParams }) {
  const { q = "", page: pageParam } = await searchParams;
  const page = pageNumber(pageParam);
  await connectDB();
  const { products, total } = await listProducts({ search: q, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE });

  return (
    <>
      <PageHeader title="Products" subtitle="Everything shown on the public Products pages.">
        <SearchBar action="/admin/products" defaultValue={q} placeholder="Search products..." />
        <Link href="/admin/products/new" className={primaryLink}>+ Add Product</Link>
      </PageHeader>
      <TableWrap>
        <thead><tr><Th>Product</Th><Th>Category</Th><Th>Updated</Th><Th>Status</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody>
          {products.length === 0 && <EmptyRow cols={5}>No products found.</EmptyRow>}
          {products.map((product) => (
            <tr key={product.id}>
              <Td>
                <div className="flex items-center gap-3">
                  {product.image ? <img src={product.image} alt="" className="h-10 w-10 rounded-lg object-cover" /> : <span className="h-10 w-10 rounded-lg bg-slate-100" />}
                  <span className="font-semibold text-navy-800">{product.title}</span>
                </div>
              </Td>
              <Td><Badge tone="maroon">{product.categoryTitle}</Badge></Td>
              <Td>{formatDate(product.updatedAt)}</Td>
              <Td><StatusBadge status={product.status} /></Td>
              <Td className="text-right"><Link href={`/admin/products/${product.id}`} className="font-semibold text-maroon-700 hover:underline">Edit</Link></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/admin/products" page={page} total={total} params={{ q }} />
    </>
  );
}
