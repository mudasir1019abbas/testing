import Link from "next/link";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { INQUIRY_TYPES, getInquiry } from "@/models/Inquiry";
import { toId } from "@/lib/adminValidators";
import InquiryReplyForm from "@/components/panel/InquiryReplyForm";
import { Card, PageHeader, StatusBadge, formatDate } from "@/components/panel/PanelUI";

export const metadata = { title: "Inquiry | Ajrak Impex Admin" };

export default async function AdminInquiryDetail({ params }) {
  const { id } = await params;
  await connectDB();
  const inquiry = await getInquiry(toId(id));
  if (!inquiry) notFound();

  const rows = [
    ["Customer", `${inquiry.customerName} (${inquiry.customerEmail})`],
    ["Company", inquiry.customerCompany || "-"],
    ["Type", INQUIRY_TYPES[inquiry.type]],
    ["Quantity", inquiry.quantity || "-"],
    ["Branch", inquiry.branchName ? `${inquiry.branchName}, ${inquiry.branchCity}` : "-"],
    ["Sent on", formatDate(inquiry.createdAt)],
  ];

  return (
    <>
      <PageHeader title={`${inquiry.ref}: ${inquiry.title}`}>
        <StatusBadge status={inquiry.status} />
        <Link href="/admin/inquiries" className="text-sm font-semibold text-maroon-700 hover:underline">Back to inquiries</Link>
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Request">
          <dl className="space-y-2 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold text-slate-500">{label}</dt><dd className="break-words">{value}</dd></div>
            ))}
          </dl>
          <p className="mt-4 whitespace-pre-line rounded-lg bg-slate-50 p-4 text-sm text-slate-700">{inquiry.message}</p>
        </Card>
        <Card title="Reply and status">
          <InquiryReplyForm inquiry={inquiry} />
        </Card>
      </div>
    </>
  );
}
