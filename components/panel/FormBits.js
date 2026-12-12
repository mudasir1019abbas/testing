"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

// ---- small building blocks shared by the admin forms ----

export const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/20";

export const primaryButton =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-maroon-800 disabled:cursor-not-allowed disabled:opacity-60";

export const secondaryButton =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:border-maroon-700 hover:text-maroon-700 disabled:cursor-not-allowed disabled:opacity-60";

export function Field({ label, error, hint, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-semibold text-navy-800">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

// Shows a success / error message under a form
export function FormMessage({ error, success }) {
  if (error) return <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  if (success) return <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>;
  return null;
}

// Upload an image (saved in public/uploads) and show a preview.
export function ImageField({ label = "Image", type = "blog", value, onChange, error }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // lets the same file be picked again later
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", type); // saves into public/upload/image/<type>/
      const { media } = await api("/admin/media", { method: "POST", body: formData });
      onChange(media.url);
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <span className="mb-1 block text-sm font-semibold text-navy-800">{label}</span>
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-dashed border-slate-300 bg-white p-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-24 w-36 rounded-md border border-slate-200 object-cover" />
        ) : (
          <div className="grid h-24 w-36 place-items-center rounded-md bg-slate-100 text-xs text-slate-400">No image</div>
        )}
        <div className="flex flex-col items-start gap-2">
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} className="sr-only" />
          <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className={secondaryButton}>
            {uploading ? "Uploading..." : value ? "Replace image" : "Upload image"}
          </button>
          {value && (
            <button type="button" onClick={() => onChange("")} className="cursor-pointer text-xs font-semibold text-red-600 hover:underline">
              Remove image
            </button>
          )}
          <span className="text-xs text-slate-500">JPG, PNG, WebP or GIF, up to 8 MB.</span>
        </div>
      </div>
      {(uploadError || error) && <p className="mt-1 text-xs text-red-600">{uploadError || error}</p>}
    </div>
  );
}

// Delete button with a confirm question. Goes to `redirectTo` afterwards (or refreshes the list).
export function DeleteButton({ url, redirectTo, label = "Delete", confirmText = "Delete this item? This cannot be undone.", className = "" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const remove = async () => {
    if (!window.confirm(confirmText)) return;
    setBusy(true);
    try {
      await api(url, { method: "DELETE" });
      if (redirectTo) router.push(redirectTo);
      router.refresh();
    } catch (err) {
      window.alert(err.message);
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={remove}
      disabled={busy}
      className={`cursor-pointer rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60 ${className}`}
    >
      {busy ? "Deleting..." : label}
    </button>
  );
}

// Sends a form to the API and handles loading / error state.
//   const { save, saving, error, errors } = useSave();
//   await save("/admin/products", "POST", values, "/admin/products");   // last argument: page to open after saving
export function useSave() {
  const router = useRouter();
  const [state, setState] = useState({ saving: false, error: "", errors: {}, success: "" });

  const save = async (url, method, body, redirectTo) => {
    setState({ saving: true, error: "", errors: {}, success: "" });
    try {
      await api(url, { method, body });
      if (redirectTo) {
        router.push(redirectTo);
        router.refresh();
      } else {
        setState({ saving: false, error: "", errors: {}, success: "Saved." });
        router.refresh();
      }
      return true;
    } catch (err) {
      setState({ saving: false, error: err.message, errors: err.errors || {}, success: "" });
      return false;
    }
  };
  return { ...state, save };
}
