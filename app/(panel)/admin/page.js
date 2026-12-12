import Link from "next/link";
import { connectDB } from "@/lib/db";
import { getAdminUser } from "@/lib/admin";
import { countProducts, listProducts } from "@/models/Product";
import { countPosts, dailyPostCounts, listPosts } from "@/models/Post";
import { getUserCount } from "@/models/User";
import { inquiryStats } from "@/models/Inquiry";
import LineChart from "@/components/panel/LineChart";
import { Badge, Card, StatusBadge, TableWrap, Td, Th, EmptyRow, formatDate } from "@/components/panel/PanelUI";
import { IconBox, IconMegaphone, IconPen } from "@/components/panel/PanelIcons";

export const metadata = { title: "Dashboard | Ajrak Impex Admin" };

const RANGES = [7, 30, 90];

// last N days as "2026-12-06" strings (oldest first)
function lastDays(count) {
  const days = [];
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toLocaleDateString("en-CA")); // yyyy-mm-dd
  }
  return days;
}

export default async function AdminDashboard({ searchParams }) {
  const { days: daysParam } = await searchParams;
  const days = RANGES.includes(Number(daysParam)) ? Number(daysParam) : 30;

  await connectDB();
  const admin = await getAdminUser();
  const [products, blogs, news, customers, inquiries, counts, recentProducts, recentBlogs, recentNews] = await Promise.all([
    countProducts(),
    countPosts("blog"),
    countPosts("news"),
    getUserCount(),
    inquiryStats(),
    dailyPostCounts(days),
    listProducts({ limit: 5 }),
    listPosts({ type: "blog", limit: 5 }),
    listPosts({ type: "news", limit: 5 }),
  ]);

  // chart data: how many blogs / news were published each day
  const dayList = lastDays(days);
  const valuesFor = (type) => dayList.map((day) => counts.find((row) => row.type === type && row.day === day)?.total || 0);
  const labels = dayList.map((day) => new Date(day).toLocaleDateString("en-GB", { day: "numeric", month: "short" }));

  // recent content: products, blogs and news mixed together, newest first
  const recent = [
    ...recentProducts.products.map((item) => ({ key: `p${item.id}`, type: "Product", title: item.title, image: item.image, category: item.categoryTitle, date: item.updatedAt, status: item.status, href: `/admin/products/${item.id}` })),
    ...recentBlogs.posts.map((item) => ({ key: `b${item.id}`, type: "Blog", title: item.titleEn, image: item.coverImage, category: item.tag || "Blog", date: item.updatedAt, status: item.status, href: `/admin/blogs/${item.id}` })),
    ...recentNews.posts.map((item) => ({ key: `n${item.id}`, type: "News", title: item.titleEn, image: item.coverImage, category: item.tag || "News", date: item.updatedAt, status: item.status, href: `/admin/news/${item.id}` })),
  ]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 6);

  const stats = [
    { label: "Products", value: products, note: "in the catalogue", href: "/admin/products" },
    { label: "Blogs", value: blogs, note: "written in admin", href: "/admin/blogs" },
    { label: "News", value: news, note: "written in admin", href: "/admin/news" },
    { label: "Customers", value: customers, note: `${inquiries.pending} pending inquiries`, href: "/admin/customers" },
  ];

  const actions = [
    { label: "Add Product", href: "/admin/products/new", icon: IconBox },
    { label: "New Blog", href: "/admin/blogs/new", icon: IconPen },
    { label: "Add News", href: "/admin/news/new", icon: IconMegaphone },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <div className="ajrak-tile pointer-events-none absolute -right-8 -top-8 h-32 w-32 rotate-45 opacity-80" aria-hidden="true" />
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Welcome back, {admin?.name}</h1>
        <p className="mt-2 max-w-xl text-sm text-white/75">Manage products, blogs, news, customers and inquiries for Ajrak Impex International from one place.</p>
      </section>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition hover:border-maroon-700/40">
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
            <p className="font-display mt-1 text-4xl font-bold text-navy-800">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title="Content Overview"
          className="lg:col-span-2"
          action={
            <div className="flex gap-1" role="group" aria-label="Date range">
              {RANGES.map((range) => (
                <Link key={range} href={`/admin?days=${range}`} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${range === days ? "bg-navy-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {range} days
                </Link>
              ))}
            </div>
          }
        >
          <LineChart labels={labels} series={[{ name: "Blogs", color: "#1e3a5f", values: valuesFor("blog") }, { name: "News", color: "#9b1c31", values: valuesFor("news") }]} />
        </Card>

        <div className="space-y-6">
          <Card title="Quick Actions">
            <div className="grid gap-2">
              {actions.map(({ label, href, icon: Icon }) => (
                <Link key={href} href={href} className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:border-maroon-700 hover:bg-maroon-50">
                  <Icon className="h-5 w-5 text-maroon-700" /> {label}
                </Link>
              ))}
            </div>
          </Card>
          <Card title="Website Status">
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Website is live</p>
            <p className="mt-1 text-xs text-slate-500">Last updated: {formatDate(recent[0]?.date || new Date())}</p>
            <Link href="/" target="_blank" className="mt-3 inline-block text-sm font-semibold text-maroon-700 hover:underline">Visit Website</Link>
          </Card>
        </div>
      </div>

      <section>
        <h2 className="font-display mb-3 text-xl font-bold text-navy-800">Recent Content</h2>
        <TableWrap>
          <thead><tr><Th>Content</Th><Th>Type</Th><Th>Category</Th><Th>Date</Th><Th>Status</Th></tr></thead>
          <tbody>
            {recent.length === 0 && <EmptyRow cols={5}>Nothing yet. Use Quick Actions to add your first item.</EmptyRow>}
            {recent.map((item) => (
              <tr key={item.key}>
                <Td>
                  <Link href={item.href} className="flex items-center gap-3 font-semibold text-navy-800 hover:text-maroon-700">
                    {item.image ? <img src={item.image} alt="" className="h-10 w-10 rounded-lg object-cover" /> : <span className="h-10 w-10 rounded-lg bg-slate-100" />}
                    <span className="line-clamp-1">{item.title}</span>
                  </Link>
                </Td>
                <Td><Badge tone="navy">{item.type}</Badge></Td>
                <Td><Badge tone="maroon">{item.category}</Badge></Td>
                <Td>{formatDate(item.date)}</Td>
                <Td><StatusBadge status={item.status} /></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </section>
    </div>
  );
}
