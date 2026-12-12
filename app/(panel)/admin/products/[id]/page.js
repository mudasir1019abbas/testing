import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getProduct } from "@/models/Product";
import { listCategories } from "@/models/Category";
import ProductForm from "@/components/panel/ProductForm";
import { PageHeader } from "@/components/panel/PanelUI";
import { toId } from "@/lib/adminValidators";

export const metadata = { title: "Product | Ajrak Impex Admin" };

export default async function EditProduct({ params }) {
  const { id } = await params;
  await connectDB();
  const categories = await listCategories();
  let product = null;
  if (id !== "new") {
    product = await getProduct(toId(id));
    if (!product) notFound();
  }
  return (
    <>
      <PageHeader title={product ? "Edit Product" : "Add Product"} />
      <ProductForm product={product} categories={categories} />
    </>
  );
}
