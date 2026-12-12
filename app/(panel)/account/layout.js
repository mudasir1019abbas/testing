import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";
import { TERMS_VERSION } from "@/lib/terms";
import CustomerShell from "@/components/panel/CustomerShell";

// Signed-in customers only (admins can look around too).
async function CustomerFrame({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?from=/account");
  if (user.termsVersion !== TERMS_VERSION) redirect("/accept-terms"); // terms changed: accept again first
  return (
    <CustomerShell name={user.name} company={user.company} verified={user.status === "verified"}>
      {children}
    </CustomerShell>
  );
}

export default function AccountLayout({ children }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-slate-500">Loading your panel...</div>}>
      <CustomerFrame>{children}</CustomerFrame>
    </Suspense>
  );
}
