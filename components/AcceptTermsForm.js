"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Button } from "@/components/UI";

// Shown when the Terms or Privacy Policy changed since the user last accepted them.
export default function AcceptTermsForm() {
  const router = useRouter();
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!agree) {
      setError("Please tick the box to continue.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const { redirectTo } = await api("/account/accept-terms", { method: "POST", body: { agree: true } });
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="flex items-start gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-maroon-700" />
        <span>
          I have read and agree to the{" "}
          <Link href="/terms-of-service" target="_blank" className="font-semibold text-maroon-700 hover:underline">Terms of Service</Link> and{" "}
          <Link href="/privacy-policy" target="_blank" className="font-semibold text-maroon-700 hover:underline">Privacy Policy</Link>.
        </span>
      </label>
      {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={saving} className="w-full">{saving ? "Saving..." : "Accept and continue"}</Button>
    </form>
  );
}
