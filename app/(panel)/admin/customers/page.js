import Link from "next/link";
import { connectDB } from "@/lib/db";
import { listCustomers } from "@/models/User";
import { listBranches } from "@/models/Branch";
import CustomerControls from "@/components/panel/CustomerControls";
import { EmptyRow, PAGE_SIZE, PageHeader, Pagination, SearchBar, StatusBadge, TableWrap, Td, Th, formatDate, pageNumber } from "@/components/panel/PanelUI";

export const metadata = { title: "Customers | Ajrak Impex Admin" };

export default async function AdminCustomers({ searchParams }) {
  const { q = "", status = "", page: pageParam } = await searchParams;
  const page = pageNumber(pageParam);
  await connectDB();
  const [{ customers, total }, branches] = await Promise.all([
    listCustomers({ search: q, status, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE }),
    listBranches(),
  ]);

  const filterLink = (value, label) => (
    <Link href={`/admin/customers?${new URLSearchParams({ ...(q && { q }), ...(value && { status: value }) })}`} className={`rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold ${status === value ? "bg-navy-800 text-white" : "bg-white text-slate-600 hover:bg-slate-100"}`}>
      {label}
    </Link>
  );

  return (
    <>
      <PageHeader title="Customers" subtitle="Approve new accounts and assign each customer to a branch office.">
        <SearchBar action="/admin/customers" defaultValue={q} hidden={{ status }} placeholder="Search name, email, company..." />
      </PageHeader>
      <div className="mb-4 flex gap-2">{filterLink("", "All")}{filterLink("pending", "Pending")}{filterLink("verified", "Verified")}</div>
      <TableWrap>
        <thead><tr><Th>Customer</Th><Th>Company</Th><Th>Joined</Th><Th>Inquiries</Th><Th>Status</Th><Th>Approval and branch</Th></tr></thead>
        <tbody>
          {customers.length === 0 && <EmptyRow cols={6}>No customers found.</EmptyRow>}
          {customers.map((customer) => (
            <tr key={customer.id}>
              <Td>
                <p className="font-semibold text-navy-800">{customer.name}{customer.isAdmin && " (admin)"}</p>
                <p className="text-xs text-slate-500">{customer.email}</p>
              </Td>
              <Td>{customer.company || "-"}</Td>
              <Td>{formatDate(customer.createdAt)}</Td>
              <Td>{customer.inquiryCount}</Td>
              <Td><StatusBadge status={customer.status} /></Td>
              <Td><CustomerControls customer={customer} branches={branches} /></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath="/admin/customers" page={page} total={total} params={{ q, status }} />
    </>
  );
}
