import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import AcceptTermsForm from "@/components/AcceptTermsForm";
import { getCurrentUser } from "@/lib/currentUser";
import { TERMS_VERSION } from "@/lib/terms";

export const metadata = { title: "Accept updated terms | Ajrak Impex", robots: { index: false, follow: false } };

async function AcceptTerms() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?from=/account");
  if (user.termsVersion === TERMS_VERSION) redirect(user.isAdmin ? "/admin" : "/account");
  return (
    <AuthLayout title="Our terms have been updated" subtitle="Please review and accept them to keep using your account.">
      <AcceptTermsForm />
    </AuthLayout>
  );
}

export default function AcceptTermsPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-slate-500">Loading...</p>}>
      <AcceptTerms />
    </Suspense>
  );
}
