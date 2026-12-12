import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getAdminUser } from "@/lib/admin";
import { TERMS_VERSION } from "@/lib/terms";
import { countPendingCustomers } from "@/models/User";
import { countNewContactMessages } from "@/models/ContactMessage";
import { inquiryStats } from "@/models/Inquiry";
import AdminShell from "@/components/panel/AdminShell";

// Only admins get in. Everyone else is sent to the login page.
async function AdminFrame({ children }) {
  const admin = await getAdminUser();
  if (!admin) redirect("/login?from=/admin");
  if (admin.termsVersion !== TERMS_VERSION) redirect("/accept-terms"); // terms changed: accept again first

  const [pendingCustomers, newMessages, inquiries] = await Promise.all([
    countPendingCustomers(),
    countNewContactMessages(),
    inquiryStats(),
  ]);
  const notifications = [];
  if (inquiries.pending) notifications.push({ label: `${inquiries.pending} pending customer inquiries`, href: "/admin/inquiries" });
  if (newMessages) notifications.push({ label: `${newMessages} new website messages`, href: "/admin/inquiries?tab=messages" });
  if (pendingCustomers) notifications.push({ label: `${pendingCustomers} customers waiting for approval`, href: "/admin/customers?status=pending" });

  return <AdminShell userName={admin.name} notifications={notifications}>{children}</AdminShell>;
}

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-slate-500">Loading admin panel...</div>}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
