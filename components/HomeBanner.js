"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Home page banner set in the admin panel. Visitors can close it. The closed state is
// remembered per banner version, so when the admin changes the banner, it shows again.
export default function HomeBanner({ banner }) {
  const storageKey = banner ? `homeBanner:${banner.updatedAt}` : "";
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!banner) return;
    try {
      if (localStorage.getItem(storageKey) !== "1") setShow(true);
    } catch {
      setShow(true); // storage blocked: still show it
    }
  }, [banner, storageKey]);

  if (!banner || !show) return null;

  const close = () => {
    try { localStorage.setItem(storageKey, "1"); } catch {}
    setShow(false);
  };

  const isInternal = banner.linkUrl.startsWith("/");

  return (
    <div className="bg-maroon-700 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center text-sm">
        {banner.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={banner.imageUrl} alt="" className="hidden h-8 w-12 rounded object-cover sm:block" />
        )}
        <p>
          {banner.message}{" "}
          {banner.linkUrl && banner.linkLabel && (
            isInternal ? (
              <Link href={banner.linkUrl} className="font-semibold underline underline-offset-2">{banner.linkLabel}</Link>
            ) : (
              <a href={banner.linkUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">{banner.linkLabel}</a>
            )
          )}
        </p>
        <button type="button" onClick={close} aria-label="Close banner" className="cursor-pointer text-xl leading-none">×</button>
      </div>
    </div>
  );
}
