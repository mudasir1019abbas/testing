import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/currentUser";
import { listBranches } from "@/models/Branch";
import { Badge, PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Branch Offices | Ajrak Impex" };

export default async function AccountBranches() {
  const user = await getCurrentUser();
  await connectDB();
  const branches = await listBranches();
  return (
    <>
      <PageHeader title="Branch Offices" subtitle="Contact the office closest to you." />
      <div className="grid gap-4 sm:grid-cols-2">
        {branches.length === 0 && <p className="text-sm text-slate-500">No branch offices have been added yet.</p>}
        {branches.map((branch) => (
          <div key={branch.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-navy-800">{branch.name}</h2>
              {branch.id === user.branchId && <Badge tone="green">Your branch</Badge>}
            </div>
            <p className="mt-1 text-sm font-semibold text-maroon-700">{branch.city}</p>
            <p className="mt-2 text-sm text-slate-600">{branch.address}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
              {branch.phone && <a href={`tel:${branch.phone}`} className="text-navy-800 hover:underline">{branch.phone}</a>}
              {branch.email && <a href={`mailto:${branch.email}`} className="text-navy-800 hover:underline">{branch.email}</a>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
