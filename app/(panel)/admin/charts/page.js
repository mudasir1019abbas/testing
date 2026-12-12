import { getChartData } from "@/lib/reports";
import ChartsGroup from "@/components/panel/ChartsGroup";
import { PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Charts | Ajrak Impex Admin" };

export default async function AdminCharts() {
  const data = await getChartData();
  return (
    <>
      <PageHeader title="Charts" subtitle="Overview of blogs, news, inquiries, products and accounts." />
      <ChartsGroup data={data} />
    </>
  );
}
