import BannerForm from "@/components/panel/BannerForm";
import { PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Banner | Ajrak Impex Admin" };

export default function AdminBanner() {
  return (
    <>
      <PageHeader title="Home Page Banner" subtitle="One banner at the top of the home page. Visitors can close it." />
      <BannerForm />
    </>
  );
}
