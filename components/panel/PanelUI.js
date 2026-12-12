import Link from "next/link";

// Small display pieces shared by the admin and customer panels (no state, so they work in server pages).

export const formatDate = (value) =>
  value ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value)) : "-";

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-3xl font-bold text-navy-800 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function Card({ title, action, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-xl font-bold text-navy-800">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const tones = {
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-sky-100 text-sky-700",
  slate: "bg-slate-100 text-slate-600",
  maroon: "bg-maroon-50 text-maroon-700",
  navy: "bg-navy-800/10 text-navy-800",
};
export function Badge({ tone = "slate", children }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

const statusTone = { published: "green", verified: "green", replied: "green", draft: "amber", pending: "amber", new: "amber", sent: "blue", closed: "slate", read: "slate" };
export function StatusBadge({ status }) {
  return <Badge tone={statusTone[status] || "slate"}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
}

// Scrollable table wrapper so wide tables work on phones
export function TableWrap({ children }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-[40rem] text-left text-sm">{children}</table>
    </div>
  );
}
export const Th = ({ children, className = "" }) => (
  <th className={`bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${className}`}>{children}</th>
);
export const Td = ({ children, className = "" }) => <td className={`border-t border-slate-100 px-4 py-3 align-middle ${className}`}>{children}</td>;
export function EmptyRow({ cols, children }) {
  return (
    <tr>
      <td colSpan={cols} className="px-4 py-12 text-center text-sm text-slate-500">{children}</td>
    </tr>
  );
}

// Search box (plain GET form, so no JavaScript is needed). `hidden` keeps other filters in the URL.
export function SearchBar({ action, defaultValue = "", placeholder = "Search...", hidden = {} }) {
  return (
    <form action={action} className="flex gap-2">
      {Object.entries(hidden).map(([name, value]) => value && <input key={name} type="hidden" name={name} value={value} />)}
      <input
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/20 sm:w-64"
      />
      <button className="cursor-pointer rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-900">Search</button>
    </form>
  );
}

export const PAGE_SIZE = 10;

// "Page 2 of 5" with previous / next links that keep the other search parameters.
export function Pagination({ basePath, page, total, params = {} }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (pages <= 1) return null;
  const link = (target) => {
    const search = new URLSearchParams({ ...params, page: String(target) });
    return `${basePath}?${search}`;
  };
  const cls = "rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-800 transition hover:border-maroon-700 hover:text-maroon-700";
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-between">
      {page > 1 ? <Link href={link(page - 1)} className={cls}>Previous</Link> : <span />}
      <span className="text-sm text-slate-500">Page {page} of {pages} · {total} total</span>
      {page < pages ? <Link href={link(page + 1)} className={cls}>Next</Link> : <span />}
    </nav>
  );
}

// ?page= from the URL as a safe number
export const pageNumber = (value) => Math.max(1, Math.floor(Number(value)) || 1);

export const primaryLink = "inline-flex items-center justify-center gap-2 rounded-lg bg-maroon-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-maroon-800";
export const outlineLink = "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:border-maroon-700 hover:text-maroon-700";
