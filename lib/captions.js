// Turns an image saved with a caption (data-caption on the <img>) into a figure with a
// visible caption. Caption text is already cleaned by sanitize-html when the post is saved,
// but it is escaped again here to be safe.
const escapeHtml = (text) =>
  text
    .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") // undo attribute encoding
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderCaptions(html) {
  return String(html || "").replace(/<img\b[^>]*>/g, (tag) => {
    const match = tag.match(/\sdata-caption="([^"]*)"/);
    if (!match || !match[1]) return tag;
    const image = tag.replace(match[0], "");
    return `<figure class="article-figure">${image}<figcaption>${escapeHtml(match[1])}</figcaption></figure>`;
  });
}
