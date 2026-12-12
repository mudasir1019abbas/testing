import PostEditPage from "@/components/panel/PostEditPage";

export const metadata = { title: "Edit Blogs | Ajrak Impex Admin" };

export default function EditBlogs({ params }) {
  return <PostEditPage type="blog" params={params} />;
}
