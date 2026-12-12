import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getCategory } from "@/models/Category";
import CategoryForm from "@/components/panel/CategoryForm";
import { PageHeader } from "@/components/panel/PanelUI";
import { toId } from "@/lib/adminValidators";

export const metadata = { title: "Category | Ajrak Impex Admin" };

export default async function EditCategory({ params }) {
  const { id } = await params;
  await connectDB();
  let category = null;
  if (id !== "new") {
    category = await getCategory(toId(id));
    if (!category) notFound();
  }
  return (
    <>
      <PageHeader title={category ? "Edit Category" : "Add Category"} />
      <CategoryForm category={category} />
    </>
  );
}
