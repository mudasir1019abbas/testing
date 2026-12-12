import { connectDB } from "@/lib/db";
import { listMedia } from "@/models/Media";
import MediaLibrary from "@/components/panel/MediaLibrary";
import { PageHeader } from "@/components/panel/PanelUI";

export const metadata = { title: "Media | Ajrak Impex Admin" };

export default async function AdminMedia() {
  await connectDB();
  const { items } = await listMedia({ limit: 60 });
  return (
    <>
      <PageHeader title="Media" subtitle="Images are saved inside the project in public/uploads." />
      <MediaLibrary items={items} />
    </>
  );
}
