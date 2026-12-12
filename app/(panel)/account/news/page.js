import Link from "next/link";
import { getBlogCards, getNewsSummaries } from "@/lib/content";
import { Badge, PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Blog & News | Ajrak Impex" };

export default async function AccountNews() {
  const [blogs, news] = await Promise.all([getBlogCards(), getNewsSummaries()]);
  const items = [
    ...blogs.map((post) => ({ key: `b-${post.slug}`, kind: "Blog", title: post.title_en, text: post.description_en, date: post.date, href: `/blogs/${post.slug}`, sort: String(post.publishedAt) })),
    ...news.map((post) => ({ key: `n-${post.slug}`, kind: "News", title: post.title, text: post.text, date: post.date, href: `/news/${post.slug}`, sort: "" })),
  ];
  return (
    <>
      <PageHeader title="Blog & News" subtitle="Latest updates from Ajrak Impex." />
      <div className="space-y-6">
        {[["Blog", blogs.length], ["News", news.length]].map(([kind]) => (
          <section key={kind}>
            <h2 className="font-display mb-3 text-2xl font-bold text-navy-800">{kind === "Blog" ? "Blogs" : "News"}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.filter((item) => item.kind === kind).map((item) => (
                <Link key={item.key} href={item.href} target="_blank" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-maroon-700/40">
                  <Badge tone="maroon">{item.date}</Badge>
                  <h3 className="mt-2 font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-1 line-clamp-3 text-sm text-slate-600">{item.text}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
