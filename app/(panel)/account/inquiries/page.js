import Link from "next/link";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/currentUser";
import { INQUIRY_TYPES, listInquiries } from "@/models/Inquiry";
import { EmptyRow, PAGE_SIZE, PageHeader, Pagination, StatusBadge, TableWrap, Td, Th, formatDate, pageNumber, primaryLink } from "@/components/panel/PanelUI";

export const metadata = { title: "My Inquiries | Ajrak Impex" };

export default async function MyInquiries({ searchParams }) {
  const { page: pageParam } = await searchParams;
  const page = pageNumber(pageParam);
  const user = await getCurrentUser();
  await connectDB();
  const { inquiries, total } = await listInquiries({ userId: user.id, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE });

  return (
    <>
      <PageHeader title="My Inquiries" subtitle="Quote, swatch and catalog requests you have sent.">
        <Link href="/account/inquiries/new" className={primaryLink}>+ New Inquiry</Link>
      </PageHeader>
      <TableWrap>
        <thead><tr><Th>Ref ID</Th><Th>Product / Request</Th><Th>Branch</Th><Th>Date</Th><Th>Status</Th></tr></thead>
        <tbody>
          {inquiries.length === 0 && <EmptyRow cols={5}>You have not sent any inquiry yet.</EmptyRow>}
          {inquiries.map((inquiry) => (
            <tr key={inquiry.id}>
              <Td className="font-semibold text-navy-800">{inquiry.ref}</Td>
              <Td>
                <p>{inquiry.title}</p>
                <p className="text-xs text-slate-500">{INQUIRY_TYPES[inquiry.type]}</p>
                {inquiry.adminReply && (
                  <p className="mt-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800"><strong>Reply from Ajrak Impex:</strong> {inquiry.adminReply}</p>
                )}
              </Td>
              <Td>{inquiry.branchName || "-"}</Td>
              <Td>{formatDate(inquiry.createdAt)}</Td>
              <Td><StatusBadge status={inquiry.status} /></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/account/inquiries" page={page} total={total} />
    </>
  );
}
