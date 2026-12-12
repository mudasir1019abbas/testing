import { Suspense } from "react";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export const metadata = { title: "Reset password | Ajrak Impex", robots: { index: false, follow: false } };

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-500">Loading...</p>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
