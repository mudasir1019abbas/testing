import "server-only";
import sanitizeHtml from "sanitize-html";

// The Tiptap editor produces HTML. Before saving it we remove everything that is
// not plain article formatting (scripts, event handlers, odd attributes, ...).
export function cleanHtml(html) {
  return sanitizeHtml(String(html || ""), {
    allowedTags: ["p", "br", "h2", "h3", "h4", "strong", "em", "u", "s", "ul", "ol", "li", "blockquote", "a", "img", "hr", "code", "pre",
      "table", "thead", "tbody", "tr", "th", "td", "div"], // div is kept only for chart blocks (see exclusiveFilter)
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "data-caption"],
      p: ["style"],
      h2: ["style"],
      h3: ["style"],
      h4: ["style"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
      div: ["data-chart", "data-title", "data-note", "data-items"],
    },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (tag, attribs) => ({ tagName: "a", attribs: { ...attribs, target: "_blank", rel: "noopener noreferrer" } }),
    },
    exclusiveFilter: (frame) =>
      // Images must be uploaded files (/upload/... or older /uploads/...) or https links
      (frame.tag === "img" && !/^(\/uploads?\/|https:\/\/)/.test(frame.attribs.src || "")) ||
      // A div that is not a chart block is removed
      (frame.tag === "div" && !frame.attribs["data-chart"]),
  }).trim();
}

// Plain text version, used for excerpts and "min read".
export function htmlToText(html) {
  // a space is added after block tags so "<p>Hello</p><p>Body</p>" becomes "Hello Body"
  const spaced = String(html || "").replace(/<\/(p|h[1-6]|li|blockquote|div)>|<br\s*\/?>/gi, " ");
  return sanitizeHtml(spaced, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}

export function readTime(html) {
  const words = htmlToText(html).split(" ").filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
