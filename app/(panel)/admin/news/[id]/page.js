import PostEditPage from "@/components/panel/PostEditPage";

export const metadata = { title: "Edit News | Ajrak Impex Admin" };

export default function EditNews({ params }) {
  return <PostEditPage type="news" params={params} />;
}
