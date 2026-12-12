import { serializeJsonLd } from "@/lib/seo";

/**
 * Render Schema.org JSON-LD structured data in a native <script> tag.
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
