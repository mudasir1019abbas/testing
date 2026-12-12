"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Emblem } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import {
  IconBell, IconBox, IconChevron, IconClose, IconCog, IconDashboard, IconExternal, IconFolder,
  IconImage, IconInbox, IconLogout, IconMegaphone, IconMenu, IconNews, IconPen, IconUsers,
} from "@/components/panel/PanelIcons";

const nav = [
  { href: "/admin", label: "Dashboard", icon: IconDashboard },
  { href: "/admin/products", label: "Products", icon: IconBox },
  { href: "/admin/categories", label: "Categories", icon: IconFolder },
  { href: "/admin/blogs", label: "Blogs", icon: IconPen },
  { href: "/admin/news", label: "News", icon: IconNews },
  { href: "/admin/inquiries", label: "Inquiries", icon: IconInbox },
  { href: "/admin/customers", label: "Customers", icon: IconUsers },
  { href: "/admin/media", label: "Media", icon: IconImage },
  { href: "/admin/banner", label: "Banner", icon: IconMegaphone },
  { href: "/admin/charts", label: "Charts", icon: IconDashboard },
  { href: "/admin/settings", label: "Settings", icon: IconCog },
];

// Admin layout: dark blue sidebar (drawer on phones), top bar with notifications and profile menu.
//   notifications: [{ label, href }]  (things that need the admin's attention)
export default function AdminShell({ userName, notifications, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(""); // "" | "bell" | "profile"
  const topbarRef = useRef(null);

  // Close menus after moving to another page, or when clicking outside
  useEffect(() => {
    setDrawer(false);
    setMenu("");
  }, [pathname]);
  useEffect(() => {
    const close = (event) => !topbarRef.current?.contains(event.target) && setMenu("");
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const isActive = (href) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const sidebar = (
    <div className="relative flex h-full flex-col overflow-hidden bg-navy-900 text-white">
      {/* Ajrak pattern corners */}
      <div className="ajrak-tile pointer-events-none absolute -left-10 -top-10 h-28 w-28 rotate-45 opacity-90" aria-hidden="true" />
      <div className="ajrak-tile pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rotate-45 opacity-90" aria-hidden="true" />

      <Link href="/admin" className="relative mt-8 flex flex-col items-center gap-2 px-4 text-center">
        <Emblem className="h-14 w-14" />
        <span className="font-display text-2xl font-bold leading-none tracking-wide">AJRAK IMPEX</span>
        <span className="text-[10px] tracking-[0.2em] text-white/60">Tradition • Trade • Global Reach</span>
      </Link>

      <nav aria-label="Admin menu" className="relative mt-8 flex-1 space-y-1 overflow-y-auto px-3">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              isActive(href) ? "bg-maroon-700 text-white shadow-md" : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon /> {label}
          </Link>
        ))}
        <div className="my-3 border-t border-white/15" />
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
          <IconExternal /> View Website
        </Link>
        <button onClick={handleLogout} className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
          <IconLogout /> Logout
        </button>
      </nav>
      <div className="h-36" aria-hidden="true" />
    </div>
  );

  return (
    <div className="panel-bg min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>

      {/* Phone drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <aside className="relative h-full w-64 max-w-[80%]">
            {sidebar}
            <button aria-label="Close menu" onClick={() => setDrawer(false)} className="absolute right-2 top-2 cursor-pointer rounded-lg p-2 text-white hover:bg-white/10">
              <IconClose />
            </button>
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header ref={topbarRef} className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <button aria-label="Open menu" onClick={() => setDrawer(true)} className="cursor-pointer rounded-lg p-2 text-navy-800 hover:bg-slate-100 lg:hidden">
            <IconMenu className="h-6 w-6" />
          </button>
          <span className="hidden h-6 w-px bg-navy-800/60 lg:block" aria-hidden="true" />
          <p className="font-display truncate text-xl font-bold text-navy-800">Ajrak Impex Admin Panel</p>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            {/* Notifications */}
            <div className="relative">
              <button aria-label={`Notifications (${notifications.length})`} aria-expanded={menu === "bell"} onClick={() => setMenu(menu === "bell" ? "" : "bell")} className="relative cursor-pointer rounded-lg p-2 text-navy-800 hover:bg-slate-100">
                <IconBell className="h-6 w-6" />
                {notifications.length > 0 && (
                  <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-maroon-700 px-1 text-[10px] font-bold text-white">{notifications.length}</span>
                )}
              </button>
              {menu === "bell" && (
                <div className="absolute right-0 mt-2 w-72 max-w-[85vw] rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                  <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Needs your attention</p>
                  {notifications.length === 0 && <p className="px-4 py-3 text-sm text-slate-500">You are all caught up.</p>}
                  {notifications.map((item) => (
                    <Link key={item.href} href={item.href} className="block px-4 py-2.5 text-sm text-navy-800 hover:bg-maroon-50">{item.label}</Link>
                  ))}
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button aria-expanded={menu === "profile"} onClick={() => setMenu(menu === "profile" ? "" : "profile")} className="flex cursor-pointer items-center gap-2 rounded-lg p-1 hover:bg-slate-100">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-maroon-700 text-sm font-bold text-white">{userName.charAt(0).toUpperCase()}</span>
                <span className="hidden text-sm font-semibold text-navy-800 sm:block">{userName}</span>
                <IconChevron className="hidden h-4 w-4 text-slate-500 sm:block" />
              </button>
              {menu === "profile" && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
                  <Link href="/" target="_blank" className="block px-4 py-2.5 text-sm text-navy-800 hover:bg-maroon-50">View website</Link>
                  <button onClick={handleLogout} className="block w-full cursor-pointer px-4 py-2.5 text-left text-sm text-navy-800 hover:bg-maroon-50">Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
