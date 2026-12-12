import PostListPage from "@/components/panel/PostListPage";

export const metadata = { title: "News | Ajrak Impex Admin" };

export default function AdminNews({ searchParams }) {
  return <PostListPage type="news" searchParams={searchParams} />;
}
