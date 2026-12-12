import { panelHeadingFont } from "@/lib/fonts";

export const metadata = {
  robots: { index: false, follow: false }, // panels are private, keep them out of Google
};

// The admin and customer panels have their own sidebar, so no website menu/footer here.
export default function PanelLayout({ children }) {
  return <div className={`${panelHeadingFont.variable} min-h-screen`}>{children}</div>;
}
