import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getPost } from "@/models/Post";
import { toId } from "@/lib/adminValidators";
import PostForm from "@/components/panel/PostForm";
import { PageHeader } from "@/components/panel/PanelUI";

// Add / edit page for a blog or news article.
export default async function PostEditPage({ type, params }) {
  const { id } = await params;
  await connectDB();
  let post = null;
  if (id !== "new") {
    post = await getPost(toId(id));
    if (!post || post.type !== type) notFound();
  }
  const name = type === "blog" ? "Blog" : "News";
  return (
    <>
      <PageHeader title={post ? `Edit ${name}` : `New ${name}`} />
      <PostForm type={type} post={post} />
    </>
  );
}
