import PostListPage from "@/components/panel/PostListPage";

export const metadata = { title: "Blogs | Ajrak Impex Admin" };

export default function AdminBlogs({ searchParams }) {
  return <PostListPage type="blog" searchParams={searchParams} />;
}
