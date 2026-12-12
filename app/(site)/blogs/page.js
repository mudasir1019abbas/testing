import BlogList from "@/components/BlogList";
import { PageHero } from "@/components/UI";
import { getBlogCards } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blogs",
  description:
    "In-depth stories, trade insights, and value-addition guides from Ajrak Impex International.",
  path: "/blogs",
});

export default async function BlogsPage() {
  // Built-in blogs + blogs written in the admin panel
  const posts = await getBlogCards();

  return (
    <>
      <PageHero
        title="Blogs"
        text="In-depth stories, trade insights, and value-addition guides from Ajrak Impex International."
      />
      <BlogList posts={posts} />
    </>
  );
}
