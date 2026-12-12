"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import { api } from "@/lib/api";

// Opens from the email link: /verify-email?token=...
export default function VerifyEmail() {
  const token = useSearchParams().get("token") || "";
  const [state, setState] = useState({ status: "working", message: "" });

  useEffect(() => {
    if (!token) {
      setState({ status: "error", message: "This link is incomplete. Open the link from your email again." });
      return;
    }
    api("/auth/verify-email", { method: "POST", body: { token } })
      .then(() => setState({ status: "done", message: "Your email is confirmed and you are now logged in." }))
      .catch((err) => setState({ status: "error", message: err.message }));
  }, [token]);

  return (
    <AuthLayout title="Confirm your email" subtitle="Ajrak Impex International">
      <div className="space-y-4 text-sm leading-6 text-slate-600" role="status">
        <p>{state.status === "working" ? "Checking your link..." : state.message}</p>
        {state.status === "done" && (
          <a href="/account" className="inline-block rounded-lg bg-maroon-700 px-5 py-2.5 font-semibold text-white hover:bg-maroon-800">Go to my account</a>
        )}
        {state.status === "error" && (
          <Link href="/login" className="inline-block font-semibold text-maroon-700 hover:underline">Back to log in</Link>
        )}
      </div>
    </AuthLayout>
  );
}
