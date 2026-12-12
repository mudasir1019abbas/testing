import Link from "next/link";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/currentUser";
import { inquiryStats, listInquiries } from "@/models/Inquiry";
import { listBranches } from "@/models/Branch";
import { Card, EmptyRow, StatusBadge, TableWrap, Td, Th, formatDate, outlineLink } from "@/components/panel/PanelUI";

export const metadata = { title: "My Account | Ajrak Impex" };

export default async function AccountOverview() {
  const user = await getCurrentUser();
  await connectDB();
  const [stats, { inquiries }, branches] = await Promise.all([
    inquiryStats(user.id),
    listInquiries({ userId: user.id, limit: 5 }),
    listBranches(),
  ]);
  const branch = branches.find((item) => item.id === user.branchId) || null;

  const cards = [
    { label: "Account Status", value: user.status === "verified" ? "Verified" : "Pending", note: user.status === "verified" ? "Approved by admin" : "Admin will review soon", tone: user.status === "verified" ? "text-emerald-700" : "text-amber-600" },
    { label: "My Inquiries", value: stats.total, note: `${stats.pending} waiting for reply` },
    { label: "Swatch Requests", value: stats.swatches, note: `${stats.swatchesSent} sent or answered` },
    { label: "Assigned Branch", value: branch ? branch.city : "Not yet", note: branch ? branch.name : "Admin will assign one", small: true },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{card.label}</p>
            <p className={`font-display mt-1 font-bold ${card.small ? "text-3xl" : "text-4xl"} ${card.tone || "text-navy-800"}`}>{card.value}</p>
            <p className="mt-1 text-xs text-slate-500">{card.note}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-navy-800">Recent Inquiries</h2>
          <Link href="/account/inquiries" className="text-sm font-semibold text-maroon-700 hover:underline">View all</Link>
        </div>
        <TableWrap>
          <thead><tr><Th>Ref ID</Th><Th>Product / Request</Th><Th>Branch</Th><Th>Status</Th></tr></thead>
          <tbody>
            {inquiries.length === 0 && <EmptyRow cols={4}>No inquiries yet. Send your first one with “New Inquiry”.</EmptyRow>}
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id}>
                <Td className="font-semibold text-navy-800">{inquiry.ref}</Td>
                <Td>{inquiry.title}</Td>
                <Td>{inquiry.branchName || "-"}</Td>
                <Td><StatusBadge status={inquiry.status} /></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </section>

      <Card title="Direct Support: Our Branch Offices">
        <p className="text-sm text-slate-600">
          {branch ? `Your branch is ${branch.name} in ${branch.city}. ${branch.phone ? `Call ${branch.phone}.` : ""}` : "Talk to one of our branch offices for samples, pricing and shipping help."}
        </p>
        <Link href="/account/branches" className={`${outlineLink} mt-4`}>Contact Branch</Link>
      </Card>
    </div>
  );
}
