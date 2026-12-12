import Link from "next/link";
import { connectDB } from "@/lib/db";
import { INQUIRY_TYPES, listInquiries } from "@/models/Inquiry";
import { listContactMessages } from "@/models/ContactMessage";
import MessageStatus from "@/components/panel/MessageStatus";
import { EmptyRow, PAGE_SIZE, PageHeader, Pagination, StatusBadge, TableWrap, Td, Th, formatDate, pageNumber } from "@/components/panel/PanelUI";

export const metadata = { title: "Inquiries | Ajrak Impex Admin" };

export default async function AdminInquiries({ searchParams }) {
  const { tab = "customers", page: pageParam } = await searchParams;
  const page = pageNumber(pageParam);
  const showMessages = tab === "messages";
  const offset = (page - 1) * PAGE_SIZE;

  await connectDB();
  const inquiryData = showMessages ? null : await listInquiries({ limit: PAGE_SIZE, offset });
  const messageData = showMessages ? await listContactMessages({ limit: PAGE_SIZE, offset }) : null;

  const tabClass = (active) => `rounded-lg px-4 py-2 text-sm font-semibold ${active ? "bg-navy-800 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`;

  return (
    <>
      <PageHeader title="Inquiries" subtitle="Requests from customer accounts and messages from the contact form." />
      <div className="mb-4 flex gap-2">
        <Link href="/admin/inquiries" className={tabClass(!showMessages)}>Customer inquiries</Link>
        <Link href="/admin/inquiries?tab=messages" className={tabClass(showMessages)}>Website messages</Link>
      </div>

      {!showMessages && (
        <>
          <TableWrap>
            <thead><tr><Th>Ref</Th><Th>Customer</Th><Th>Request</Th><Th>Date</Th><Th>Status</Th><Th className="text-right">Action</Th></tr></thead>
            <tbody>
              {inquiryData.inquiries.length === 0 && <EmptyRow cols={6}>No customer inquiries yet.</EmptyRow>}
              {inquiryData.inquiries.map((inquiry) => (
                <tr key={inquiry.id}>
                  <Td className="font-semibold text-navy-800">{inquiry.ref}</Td>
                  <Td>
                    <p className="font-semibold">{inquiry.customerName}</p>
                    <p className="text-xs text-slate-500">{inquiry.customerCompany || inquiry.customerEmail}</p>
                  </Td>
                  <Td>
                    <p>{inquiry.title}</p>
                    <p className="text-xs text-slate-500">{INQUIRY_TYPES[inquiry.type]}</p>
                  </Td>
                  <Td>{formatDate(inquiry.createdAt)}</Td>
                  <Td><StatusBadge status={inquiry.status} /></Td>
                  <Td className="text-right"><Link href={`/admin/inquiries/${inquiry.id}`} className="font-semibold text-maroon-700 hover:underline">Open</Link></Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Pagination basePath="/admin/inquiries" page={page} total={inquiryData.total} />
        </>
      )}

      {showMessages && (
        <>
          <TableWrap>
            <thead><tr><Th>From</Th><Th>Subject and message</Th><Th>Date</Th><Th>Status</Th></tr></thead>
            <tbody>
              {messageData.messages.length === 0 && <EmptyRow cols={4}>No website messages yet.</EmptyRow>}
              {messageData.messages.map((message) => (
                <tr key={message.id}>
                  <Td>
                    <p className="font-semibold text-navy-800">{message.name}</p>
                    <a href={`mailto:${message.email}`} className="text-xs text-maroon-700 hover:underline">{message.email}</a>
                    {message.phone && <p className="text-xs text-slate-500">{message.phone}</p>}
                  </Td>
                  <Td className="max-w-md">
                    <p className="font-semibold">{message.subject}</p>
                    <p className="whitespace-pre-line text-slate-600">{message.message}</p>
                  </Td>
                  <Td>{formatDate(message.createdAt)}</Td>
                  <Td><MessageStatus id={message.id} status={message.status} /></Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Pagination basePath="/admin/inquiries" page={page} total={messageData.total} params={{ tab: "messages" }} />
        </>
      )}
    </>
  );
}
