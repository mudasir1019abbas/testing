import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/currentUser";
import { getPublicCatalog } from "@/models/Product";
import { listBranches } from "@/models/Branch";
import NewInquiryForm from "@/components/panel/NewInquiryForm";
import { PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "New Inquiry | Ajrak Impex" };

export default async function NewInquiry({ searchParams }) {
  const { product = "", type = "" } = await searchParams;
  const user = await getCurrentUser();
  await connectDB();
  const [branches, catalog] = await Promise.all([listBranches(), getPublicCatalog()]);
  const products = catalog.flatMap((category) => category.products.map((item) => item.title));

  return (
    <>
      <PageHeader title="New Inquiry" subtitle="Tell us what you need and our team will reply." />
      <div className="max-w-2xl">
        <NewInquiryForm
          branches={branches}
          products={products}
          defaults={{ type: ["quote", "swatch", "catalog", "general"].includes(type) ? type : "quote", title: String(product).slice(0, 150), branchId: user.branchId || "" }}
        />
      </div>
    </>
  );
}
