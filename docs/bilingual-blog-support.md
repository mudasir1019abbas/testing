# Bilingual Blog Support

The blog supports English and Urdu versions of the same article. Each version
has its own URL, page metadata, and localized content; shared article data such
as the slug, thumbnail, category, publication date, and status stays common.

## Routes and listing

- `/blogs` lists one card per published article. The card presents both
  translations and links to `/en/blog/[slug]` and `/ur/blog/[slug]`.
- `/en/blog/[slug]` and `/ur/blog/[slug]` render the corresponding version.
- `/blogs/[slug]` remains available for compatibility and renders English.
- The language switcher on a detail page links to the other language for the
  same slug.

The locale route in
[`app/[language]/blog/[slug]/page.js`](<../app/[language]/blog/[slug]/page.js>)
validates the locale, generates published static paths, and builds localized
metadata. It delegates article rendering to
[`app/blogs/[slug]/page.js`](<../app/blogs/[slug]/page.js>), which is shared
with the legacy route.

## Blog data

[`data/blogs.js`](../data/blogs.js) exports each article with these localized
fields:

- `title_en`, `description_en`, `content_en`
- `title_ur`, `description_ur`, `content_ur`

`content_en` and `content_ur` hold the structured article body, including
section text, chart and table labels, captions, and related copy. Common fields
include `slug`, `thumbnail`, `category`, `publishedAt`, and `status`. Only
published posts appear in the public listing, generated locale paths, and
sitemap.

When adding another article, provide its Urdu title, description, and body
alongside its English content. If a translation is unavailable, the localized
lookup falls back to English; the fallback Urdu URL is marked `noindex` and
uses the English URL as its canonical.

For articles with a different layout, set `contentType: "blocks"` and provide
`content_en.blocks` and `content_ur.blocks`. Each block can include a
`heading`, `paragraphs`, `stats`, a `table` (`headers` and `rows`), numbered
`steps`, `images` (with localized alt text and optional captions), bullet
`items`, and a `note`. The shared renderer styles these blocks for both LTR and
RTL.

Language-specific article artwork can be supplied as `bannerImage_en` /
`bannerImage_ur` and `ogImage_en` / `ogImage_ur`. The locale lookup selects the
matching banner for the page and the matching Open Graph/Twitter image for
social previews. Keep `cardImage` shared for the single listing card, and
include image dimensions and descriptive alt text for each banner and social
image.

## Urdu rendering

The shared article component sets the article wrapper's `lang` and `dir` based
on the selected content. Urdu content uses RTL direction, right alignment,
readable line spacing, and the self-hosted Noto Nastaliq Urdu font. A small
client helper updates the document language after hydration. The document and
site navigation remain LTR so RTL does not affect unrelated pages or site
chrome.

Related implementation:

- [`components/BlogLocaleAttributes.js`](../components/BlogLocaleAttributes.js)
- [`lib/fonts.js`](../lib/fonts.js)
- [`app/globals.css`](../app/globals.css)

## SEO and sitemap

Each locale route generates its own title, description, and canonical URL, plus
`en` and `ur` alternate links. The generated sitemap includes both published
locale URLs for every article. The existing metadata helper continues to
provide Open Graph and Twitter article metadata.

Relevant files:

- [`app/[language]/blog/[slug]/page.js`](<../app/[language]/blog/[slug]/page.js>)
- [`app/sitemap.js`](../app/sitemap.js)
- [`lib/seo.js`](../lib/seo.js)

## Listing component

[`components/BlogList.js`](../components/BlogList.js) renders the shared
thumbnail once, English and Urdu title/description previews, and links to both
localized routes. Keep this component and the `/blogs` page aligned if the
listing presentation or published-post rules change.
