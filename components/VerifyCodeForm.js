"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/UI";

// Asks for the 6-digit code that was emailed. Used after sign-up and on the login page.
export default function VerifyCodeForm({ email }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const verify = async (event) => {
    event.preventDefault();
    setError("");
    setInfo("");
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code from your email.");
      return;
    }
    setBusy(true);
    try {
      await api("/auth/verify-code", { method: "POST", body: { email, code } });
      window.location.assign("/account"); // full reload, so the new login is picked up
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const resend = async () => {
    setError("");
    try {
      const res = await api("/auth/resend-verification", { method: "POST", body: { email } });
      setInfo(res.message);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={verify} className="space-y-3">
      <label htmlFor="email-code" className="block text-sm font-medium text-slate-700">6-digit code</label>
      <input
        id="email-code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        inputMode="numeric"
        autoComplete="one-time-code"
        placeholder="123456"
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-center text-lg tracking-[0.4em] text-slate-800 outline-none focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/20"
      />
      {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {info && <p className="text-sm text-slate-600">{info}</p>}
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Checking..." : "Confirm email"}</Button>
      <button type="button" onClick={resend} className="cursor-pointer text-sm font-semibold text-maroon-700 hover:underline">Send me a new code</button>
    </form>
  );
}
