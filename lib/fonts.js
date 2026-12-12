import { Cormorant_Garamond, Noto_Nastaliq_Urdu } from "next/font/google";

export const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

// Serif font for headings in the admin and customer panels
export const panelHeadingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});
