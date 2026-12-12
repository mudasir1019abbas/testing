"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import { Button, Field } from "@/components/UI";
import { api } from "@/lib/api";

// Opens from the email link: /reset-password?token=...
export default function ResetPasswordForm() {
  const token = useSearchParams().get("token") || "";
  const [values, setValues] = useState({ password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (values.password.length < 8) return setError("Use at least 8 characters.");
    if (values.password !== values.confirm) return setError("The two passwords do not match.");
    setLoading(true);
    try {
      const res = await api("/auth/reset-password", { method: "POST", body: { token, password: values.password } });
      setMessage(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Choose a new password" subtitle="Ajrak Impex International" footer={<Link href="/login" className="font-semibold text-maroon-700 hover:underline">Back to log in</Link>}>
      {message ? (
        <p role="status" className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{message}</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="New password" id="password" type="password" autoComplete="new-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="At least 8 characters" />
          <Field label="Confirm new password" id="confirm" type="password" autoComplete="new-password" value={values.confirm} onChange={(e) => setValues({ ...values, confirm: e.target.value })} />
          {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Button type="submit" disabled={loading || !token} className="w-full">{loading ? "Saving..." : "Save new password"}</Button>
        </form>
      )}
    </AuthLayout>
  );
}
