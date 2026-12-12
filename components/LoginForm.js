"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthLayout from "@/components/AuthLayout";
import { Button, Field } from "@/components/UI";
import { useAuth } from "@/context/AuthContext";
import { getRedirectTarget } from "@/lib/redirect";
import { validateLogin } from "@/lib/validators";
import { api } from "@/lib/api";
import VerifyCodeForm from "@/components/VerifyCodeForm";

export default function LoginForm() {
  const { login, isAuthenticated, user } = useAuth();
  const router = useRouter();

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [resentText, setResentText] = useState("");

  // Already signed in (or just signed in): go where the visitor was heading.
  // Admins land in the admin panel, customers in their customer panel.
  useEffect(() => {
    if (isAuthenticated) router.replace(getRedirectTarget(user?.isAdmin ? "/admin" : "/account"));
  }, [isAuthenticated, user, router]);

  if (isAuthenticated) return null;

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(values);
    setErrors(errs);
    setApiError("");
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await login({ ...values, remember });
    } catch (err) {
      setApiError(err.message || "Unable to log in. Please try again.");
      setNeedsVerification(Boolean(err.errors?.needsVerification) || err.status === 403);
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to your Ajrak Impex account"
      footer={<>New here? <Link href="/signup" className="font-semibold text-maroon-700 hover:underline">Create an account</Link></>}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field label="Email" id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} error={errors.email} placeholder="you@company.com" />
        <Field label="Password" id="password" name="password" type="password" autoComplete="current-password" value={values.password} onChange={onChange} error={errors.password} placeholder="Your password" />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border-slate-300 accent-maroon-700" /> Remember me
          </label>
          <Link href="/forgot-password" className="font-medium text-maroon-700 hover:underline">Forgot password?</Link>
        </div>
        {apiError && <p role="alert" className="animate-fade-up rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{apiError}</p>}
        {needsVerification && (
          <div className="text-sm">
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await api("/auth/resend-verification", { method: "POST", body: { email: values.email } });
                  setResentText(res.message);
                } catch (err) {
                  setResentText(err.message);
                }
              }}
              className="cursor-pointer font-semibold text-maroon-700 hover:underline"
            >
              Send me a new code and link
            </button>
            {resentText && <p className="mt-1 text-slate-600">{resentText}</p>}
          </div>
        )}
        <Button type="submit" disabled={loading} className="w-full">{loading ? "Logging in..." : "Log in"}</Button>
      </form>
      {needsVerification && values.email && (
        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="mb-3 text-sm text-slate-600">Have a code? Enter the 6-digit code from your confirmation email.</p>
          <VerifyCodeForm email={values.email.trim().toLowerCase()} />
        </div>
      )}
    </AuthLayout>
  );
}
