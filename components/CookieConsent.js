"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Shown on the first visit. The site only uses cookies needed for login, so the choice
// is recorded in this browser and nothing else changes. Any future analytics must respect it.
const KEY = "cookieConsent";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(!localStorage.getItem(KEY));
    } catch {
      setOpen(false); // storage blocked: do not show it again and again
    }
  }, []);

  if (!open) return null;

  const choose = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore: the banner just closes for this visit */
    }
    setOpen(false);
  };

  return (
    <div role="dialog" aria-label="Cookie notice" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-2xl sm:p-5">
      <p>
        We use cookies to keep you logged in and to make the site work. We do not use advertising cookies.{" "}
        <Link href="/cookie-policy" className="font-semibold text-maroon-700 underline">Read our Cookie Policy</Link>.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("accepted")} className="cursor-pointer rounded-lg bg-maroon-700 px-4 py-2 font-semibold text-white hover:bg-maroon-800">Accept</button>
        <button type="button" onClick={() => choose("declined")} className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 font-semibold text-navy-800 hover:bg-slate-50">Decline</button>
      </div>
    </div>
  );
}
