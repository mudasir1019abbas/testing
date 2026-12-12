import { connectDB } from "@/lib/db";
import { listBranches } from "@/models/Branch";
import BranchManager from "@/components/panel/BranchManager";
import { Card, PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Settings | Ajrak Impex Admin" };

export default async function AdminSettings() {
  await connectDB();
  const branches = await listBranches();
  return (
    <>
      <PageHeader title="Settings" subtitle="Branch offices are shown to customers in their panel." />
      <Card title="Branch Offices">
        <BranchManager branches={branches} />
      </Card>
    </>
  );
}
