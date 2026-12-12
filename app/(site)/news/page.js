import { PageHero } from "@/components/UI";
import NewsList from "@/components/NewsList";
import { getNewsSummaries } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "News",
  description: "News, guides and stories from the world of Ajrak and global trade.",
  path: "/news",
});

export default async function NewsPage() {
  // Built-in news + news written in the admin panel (only what the list needs)
  const articles = await getNewsSummaries();
  return (
    <>
      <PageHero title="News" text="News, guides and stories from the world of Ajrak and global trade." />
      <NewsList articles={articles} />
    </>
  );
}
