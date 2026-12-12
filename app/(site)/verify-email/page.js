import { Suspense } from "react";
import VerifyEmail from "@/components/VerifyEmail";

export const metadata = { title: "Confirm your email | Ajrak Impex", robots: { index: false, follow: false } };

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-500">Checking your link...</p>}>
      <VerifyEmail />
    </Suspense>
  );
}
