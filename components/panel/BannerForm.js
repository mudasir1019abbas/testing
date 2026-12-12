"use client";

import { useEffect, useState } from "react";
import { Field, FormMessage, ImageField, inputClass, primaryButton, useSave } from "@/components/panel/FormBits";
import { api } from "@/lib/api";

// Edits the single home page banner. Shows on the home page only.
export default function BannerForm() {
  const [values, setValues] = useState({ message: "", linkLabel: "", linkUrl: "", imageUrl: "", isActive: false });
  const [loaded, setLoaded] = useState(false);
  const { save, saving, error, errors, success } = useSave();

  useEffect(() => {
    api("/admin/banner")
      .then(({ banner }) => {
        if (banner) setValues({ message: banner.message || "", linkLabel: banner.linkLabel || "", linkUrl: banner.linkUrl || "", imageUrl: banner.imageUrl || "", isActive: banner.isActive });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    save("/admin/banner", "PUT", values, null);
  };

  if (!loaded) return <p className="text-sm text-slate-500">Loading...</p>;

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <label className="flex items-center gap-3 text-sm font-semibold text-navy-800">
        <input type="checkbox" checked={values.isActive} onChange={(e) => setValues({ ...values, isActive: e.target.checked })} className="h-4 w-4 accent-maroon-700" />
        Show the banner on the home page
      </label>

      <Field label="Message" error={errors.message} hint="One short line, up to 160 characters.">
        <input value={values.message} onChange={set("message")} className={inputClass} maxLength={160} placeholder="e.g. New: Khairpur date syrup. Request samples." />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Button text" error={errors.linkLabel}>
          <input value={values.linkLabel} onChange={set("linkLabel")} className={inputClass} maxLength={40} placeholder="e.g. Request samples" />
        </Field>
        <Field label="Button link" error={errors.linkUrl} hint="Start with / for a page on this site, or https://">
          <input value={values.linkUrl} onChange={set("linkUrl")} className={inputClass} placeholder="/contact" />
        </Field>
      </div>
      <ImageField type="banner" label="Banner image (optional)" value={values.imageUrl} onChange={(imageUrl) => setValues({ ...values, imageUrl })} error={errors.imageUrl} />

      <FormMessage error={error} success={success} />
      <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : "Save banner"}</button>
    </form>
  );
}
