"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { IconBox, IconClose, IconDashboard, IconInbox, IconLogout, IconMenu, IconNews, IconStore } from "@/components/panel/PanelIcons";

const nav = [
  { href: "/account", label: "Overview", icon: IconDashboard },
  { href: "/account/inquiries", label: "My Inquiries", icon: IconInbox },
  { href: "/account/products", label: "Products", icon: IconBox },
  { href: "/account/branches", label: "Branch Offices", icon: IconStore },
  { href: "/account/news", label: "Blog & News", icon: IconNews },
];

// Customer layout: light sidebar (drawer on phones) and a header with the company name and quick actions.
export default function CustomerShell({ name, company, verified, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [drawer, setDrawer] = useState(false);

  useEffect(() => setDrawer(false), [pathname]);

  const isActive = (href) => (href === "/account" ? pathname === "/account" : pathname.startsWith(href));
  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const sidebar = (
    <div className="flex h-full flex-col border-r border-slate-200 bg-white">
      <Link href="/" className="flex items-center gap-3 px-5 py-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-800 font-display text-xl font-bold text-white">A</span>
        <span className="leading-tight">
          <span className="font-display block text-lg font-bold text-navy-800">Ajrak Impex</span>
          <span className="block text-xs text-slate-500">Customer Panel</span>
        </span>
      </Link>

      <nav aria-label="Customer menu" className="flex-1 space-y-1 px-3">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              isActive(href) ? "bg-navy-800 text-white" : "text-navy-800 hover:bg-slate-100"
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white">
            {(company || name).slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 text-xs">
            <p className="truncate font-bold text-navy-800">{company || name}</p>
            <p className="text-slate-500">{verified ? "Verified Account" : "Awaiting approval"}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="mt-3 flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">
          <IconLogout className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block">{sidebar}</aside>

      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <aside className="relative h-full w-64 max-w-[80%]">
            {sidebar}
            <button aria-label="Close menu" onClick={() => setDrawer(false)} className="absolute right-2 top-2 cursor-pointer rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              <IconClose />
            </button>
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-8">
          <button aria-label="Open menu" onClick={() => setDrawer(true)} className="cursor-pointer rounded-lg p-2 text-navy-800 hover:bg-slate-100 lg:hidden">
            <IconMenu className="h-6 w-6" />
          </button>
          <div className="min-w-0">
            <p className="font-display text-2xl font-bold leading-tight text-navy-800">Customer Panel</p>
            <p className="truncate text-xs text-slate-500">{company ? `${company} · ` : ""}{verified ? "Verified by Admin" : "Waiting for admin approval"}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <Link href="/account/products" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-800 transition hover:border-maroon-700">Browse Products</Link>
            <Link href="/account/inquiries/new" className="rounded-lg bg-maroon-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-maroon-800">+ New Inquiry</Link>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
