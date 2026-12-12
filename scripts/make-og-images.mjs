// Creates the small link-preview ("Open Graph") pictures used when an article is
// shared on WhatsApp, Facebook, X, LinkedIn, ...
//
// Social apps ignore preview pictures that are too big. WhatsApp, for example,
// needs the file to be roughly 300 KB or less. The article banners are 600-700 KB,
// so each one gets a light copy in public/images/og/.
//
// Run:  node scripts/make-og-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const jobs = [
  ["public/images/blogs/blog1/date-banner-branded.jpeg", "public/images/og/date-banner-branded-og.jpg"],
  ["public/images/blogs/blog2/banner-blog2-branded.jpeg", "public/images/og/feed-banner-og.jpg"],
  ["public/images/blogs/blog2/ur-banner-blog2-branded.jpeg", "public/images/og/feed-banner-ur-og.jpg"],
  ["public/images/blogs/banana-banner-branded.jpeg", "public/images/og/banana-banner-og.jpg"],
  ["public/images/blogs/banana-urdu-banner-branded.jpeg", "public/images/og/banana-banner-ur-og.jpg"],
  ["public/images/articles/blog1-image1.jpeg", "public/images/og/news-iccces-og.jpg"],
];

const MAX_BYTES = 250 * 1024;

for (const [input, output] of jobs) {
  let info;
  for (const quality of [82, 74, 66, 58, 50]) {
    // width 1200, same shape as the original so nothing gets cropped
    info = await sharp(input).resize({ width: 1200 }).jpeg({ quality, mozjpeg: true }).toFile(output);
    if (info.size <= MAX_BYTES) break;
  }
  console.log(`${path.basename(output)}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}

// Big logo used as the structured-data logo is also huge; keep a light copy for previews.
if (fs.existsSync("public/images/og/default-og.jpg")) {
  console.log("default-og.jpg  ", Math.round(fs.statSync("public/images/og/default-og.jpg").size / 1024), "KB (already small)");
}
