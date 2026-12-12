"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Facebook, LinkedIn, Share, WhatsApp } from "@/components/Icons";

async function copyTextToClipboard(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!copied) throw new Error("Copy command failed");
}

// Share button.
//  - Phones: opens the native share sheet (WhatsApp, Instagram, ...).
//  - Desktop: opens a small menu with WhatsApp, Facebook, X, LinkedIn and "Copy link".
// The preview picture/title that these apps show comes from the page's Open Graph
// tags (see lib/seo.js), so the link shared here is always the article page itself.
export default function ShareButton({
  path,
  title,
  description = "",
  variant = "card",
  className = "",
  labels,
}) {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Close the menu when clicking elsewhere or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => {
      if (event.type === "keydown" ? event.key === "Escape" : !wrapperRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  const getShareUrl = () => new URL(path, window.location.origin).toString();

  const copyLink = async () => {
    try {
      await copyTextToClipboard(getShareUrl());
      setCopied(true);
      setMenuOpen(false);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      /* browser blocked clipboard access */
    }
  };

  const handleClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: description ? `${title} — ${description}` : title, url: getShareUrl() });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    setMenuOpen((open) => !open);
  };

  const shareUrl = typeof window !== "undefined" ? encodeURIComponent(getShareUrl()) : "";
  const shareTitle = encodeURIComponent(title);
  const targets = [
    { name: "WhatsApp", href: `https://wa.me/?text=${shareTitle}%20${shareUrl}`, icon: <WhatsApp className="h-4 w-4" /> },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, icon: <Facebook className="h-4 w-4" /> },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`, icon: <span className="w-4 text-center text-sm font-bold leading-none">X</span> },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, icon: <LinkedIn className="h-4 w-4" /> },
  ];

  const big = variant === "detail";
  const sizeClasses = big ? "gap-2 px-4 py-2 text-sm" : "gap-1.5 px-3 py-1.5 text-xs";
  const stateClasses = copied
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-slate-200 bg-white text-navy-800 hover:border-maroon-200 hover:bg-maroon-50 hover:text-maroon-700";
  const iconSize = big ? "h-4 w-4" : "h-3.5 w-3.5";
  const label = copied ? labels?.copied || "Link copied!" : labels?.share || "Share";

  return (
    <span ref={wrapperRef} className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-label={copied ? `${label} ${title}` : `${labels?.share || "Share"} ${title}`}
        className={`inline-flex cursor-pointer items-center rounded-full border font-semibold transition ${sizeClasses} ${stateClasses}`}
      >
        {copied ? <Check className={iconSize} /> : <Share className={iconSize} />}
        <span>{label}</span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          dir="ltr"
          className="absolute start-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-left shadow-xl"
        >
          {targets.map((target) => (
            <a
              key={target.name}
              role="menuitem"
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-maroon-50 hover:text-maroon-700"
            >
              {target.icon}
              {target.name}
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={copyLink}
            className="flex w-full cursor-pointer items-center gap-3 border-t border-slate-100 px-4 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-maroon-50 hover:text-maroon-700"
          >
            <Check className="h-4 w-4" />
            Copy link
          </button>
        </div>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? labels?.status || "Article link copied to clipboard." : ""}
      </span>
    </span>
  );
}
