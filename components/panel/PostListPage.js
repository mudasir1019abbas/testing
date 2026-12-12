import Link from "next/link";
import { connectDB } from "@/lib/db";
import { listPosts } from "@/models/Post";
import { blogPosts } from "@/data/blogs";
import { newsArticles } from "@/data/news";
import { Badge, EmptyRow, PAGE_SIZE, PageHeader, Pagination, SearchBar, StatusBadge, TableWrap, Td, Th, formatDate, pageNumber, primaryLink } from "@/components/panel/PanelUI";

// One list page for both blogs and news (type = "blog" | "news").
export default async function PostListPage({ type, searchParams }) {
  const { q = "", status = "", page: pageParam } = await searchParams;
  const page = pageNumber(pageParam);
  const isBlog = type === "blog";
  const base = isBlog ? "/admin/blogs" : "/admin/news";
  const publicBase = isBlog ? "/blogs" : "/news";

  await connectDB();
  const { posts, total } = await listPosts({ type, search: q, status, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE });

  // Articles that are part of the website code (data/blogs.js, data/news.js). Shown read-only.
  const builtIn = isBlog
    ? blogPosts.map((post) => ({ slug: post.slug, title: post.title_en, date: post.date, tag: post.tag }))
    : newsArticles.map((post) => ({ slug: post.slug, title: post.title, date: post.date, tag: post.tag }));

  const filterLink = (value, label) => (
    <Link href={`${base}?${new URLSearchParams({ ...(q && { q }), ...(value && { status: value }) })}`} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${status === value ? "bg-navy-800 text-white" : "bg-white text-slate-600 hover:bg-slate-100"} border border-slate-200`}>
      {label}
    </Link>
  );

  return (
    <>
      <PageHeader title={isBlog ? "Blogs" : "News"} subtitle={`Write ${isBlog ? "blog posts" : "news"} with the editor. Published items appear on the website straight away.`}>
        <SearchBar action={base} defaultValue={q} hidden={{ status }} placeholder="Search by title..." />
        <Link href={`${base}/new`} className={primaryLink}>+ {isBlog ? "New Blog" : "Add News"}</Link>
      </PageHeader>

      <div className="mb-4 flex gap-2">{filterLink("", "All")}{filterLink("published", "Ready")}{filterLink("draft", "Drafts")}</div>

      <TableWrap>
        <thead><tr><Th>Title</Th><Th>Tag</Th><Th>Date</Th><Th>Status</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody>
          {posts.length === 0 && <EmptyRow cols={5}>Nothing here yet.</EmptyRow>}
          {posts.map((post) => (
            <tr key={post.id}>
              <Td>
                <div className="flex items-center gap-3">
                  {post.coverImage ? <img src={post.coverImage} alt="" className="h-10 w-14 rounded-lg object-cover" /> : <span className="h-10 w-14 rounded-lg bg-slate-100" />}
                  <span className="line-clamp-2 font-semibold text-navy-800">{post.titleEn}</span>
                </div>
              </Td>
              <Td><Badge tone="maroon">{post.tag || (isBlog ? "Blog" : "News")}</Badge></Td>
              <Td>{formatDate(post.publishedAt || post.createdAt)}</Td>
              <Td><StatusBadge status={post.status} /></Td>
              <Td className="whitespace-nowrap text-right">
                {post.status === "published" && <Link href={`${publicBase}/${post.slug}`} target="_blank" className="mr-4 font-semibold text-slate-500 hover:underline">View</Link>}
                <Link href={`${base}/${post.id}`} className="font-semibold text-maroon-700 hover:underline">Edit</Link>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Pagination basePath={base} page={page} total={total} params={{ q, status }} />

      <h2 className="font-display mb-1 mt-10 text-xl font-bold text-navy-800">Built-in articles</h2>
      <p className="mb-3 text-sm text-slate-500">These are part of the website code, so they can be viewed here but not edited.</p>
      <TableWrap>
        <thead><tr><Th>Title</Th><Th>Tag</Th><Th>Date</Th><Th className="text-right">Action</Th></tr></thead>
        <tbody>
          {builtIn.map((post) => (
            <tr key={post.slug}>
              <Td className="font-semibold text-navy-800">{post.title}</Td>
              <Td><Badge tone="slate">{post.tag}</Badge></Td>
              <Td>{post.date}</Td>
              <Td className="text-right"><Link href={`${publicBase}/${post.slug}`} target="_blank" className="font-semibold text-slate-500 hover:underline">View</Link></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </>
  );
}
