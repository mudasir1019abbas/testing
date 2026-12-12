"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { FormMessage, primaryButton, secondaryButton, DeleteButton } from "@/components/panel/FormBits";

// Upload images and manage the ones already uploaded (stored in public/uploads).
export default function MediaLibrary({ items }) {
  const router = useRouter();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(0);

  const upload = async (event) => {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    if (!files.length) return;
    setUploading(true);
    setError("");
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        await api("/admin/media", { method: "POST", body: formData });
      } catch (err) {
        setError(`${file.name}: ${err.message}`);
      }
    }
    setUploading(false);
    router.refresh();
  };

  const copy = async (item) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${item.url}`);
      setCopied(item.id);
      setTimeout(() => setCopied(0), 1500);
    } catch {
      window.prompt("Copy this link", `${window.location.origin}${item.url}`);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <input ref={fileRef} type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} className="sr-only" />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className={primaryButton}>
          {uploading ? "Uploading..." : "+ Upload images"}
        </button>
        <span className="text-xs text-slate-500">JPG, PNG, WebP or GIF, up to 8 MB each. Saved in the project folder: public/uploads.</span>
      </div>
      <FormMessage error={error} />

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">No images uploaded yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt={item.filename} loading="lazy" className="aspect-video w-full object-cover" />
              <div className="space-y-2 p-3">
                <p className="truncate text-xs font-semibold text-navy-800" title={item.filename}>{item.filename}</p>
                <p className="text-xs text-slate-500">{Math.round(item.size / 1024)} KB</p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => copy(item)} className={`${secondaryButton} !px-3 !py-1.5 !text-xs`}>
                    {copied === item.id ? "Copied!" : "Copy link"}
                  </button>
                  <DeleteButton url={`/admin/media/${item.id}`} label="Delete" confirmText="Delete this image? Pages that use it will show a broken picture." className="!px-3 !py-1.5 !text-xs" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
