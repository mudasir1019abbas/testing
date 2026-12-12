import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import JsonLd from "@/components/JsonLd";
import { contactInfo } from "@/data/contact";
import { footerSocialLinks } from "@/data/navigation";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, SITE_NAME, getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const socialUrls = footerSocialLinks
  .map((item) => item.href)
  .filter((href) => href && href.startsWith("https://"));

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: contactInfo.company,
  alternateName: SITE_NAME,
  url: siteUrl,
  logo: `${siteUrl}/images/logo/ajrak-bull-emblem.png`,
  email: contactInfo.emails[0],
  telephone: contactInfo.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: contactInfo.headOffice,
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: socialUrls,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: SITE_NAME,
  publisher: { "@id": `${siteUrl}/#organization` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
