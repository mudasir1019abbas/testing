import Link from "next/link";
import { connectDB } from "@/lib/db";
import { listCategories } from "@/models/Category";
import { EmptyRow, PageHeader, TableWrap, Td, Th, primaryLink } from "@/components/panel/PanelUI";

export const metadata = { title: "Categories | Ajrak Impex Admin" };

export default async function AdminCategories() {
  await connectDB();
  const categories = await listCategories();
  return (
    <>
      <PageHeader title="Categories" subtitle="Product groups shown on the Products page.">
        <Link href="/admin/categories/new" className={primaryLink}>+ Add Category</Link>
      </PageHeader>
      <TableWrap>
        <thead><tr><Th>Category</Th><Th>Slug</Th><Th>Products</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody>
          {categories.length === 0 && <EmptyRow cols={4}>No categories yet.</EmptyRow>}
          {categories.map((category) => (
            <tr key={category.id}>
              <Td>
                <div className="flex items-center gap-3">
                  {category.image ? <img src={category.image} alt="" className="h-10 w-10 rounded-lg object-cover" /> : <span className="h-10 w-10 rounded-lg bg-slate-100" />}
                  <span className="font-semibold text-navy-800">{category.title}</span>
                </div>
              </Td>
              <Td className="text-slate-500">{category.slug}</Td>
              <Td>{category.productCount}</Td>
              <Td className="text-right"><Link href={`/admin/categories/${category.id}`} className="font-semibold text-maroon-700 hover:underline">Edit</Link></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </>
  );
}
