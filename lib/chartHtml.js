// Draws the simple charts used inside blog and news articles.
// A chart is stored in the article as: <div data-chart="bar" data-title="" data-note="" data-items="Label | 10;Label | 20"></div>
// The editor and the public page both turn that into HTML with chartToHtml().
// Kinds: "bar" (bars scaled to the biggest value), "progress" (each value is 0 to 100%), "ring" (one percentage).

const MAX_ITEMS = 12;

const escapeHtml = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const decode = (text) =>
  String(text).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// "Sindh | 0.28;Balochistan | 0.175" -> [{ label: "Sindh", value: 0.28 }, ...]
export function parseItems(text) {
  return String(text || "")
    .split(";")
    .map((part) => {
      const cut = part.lastIndexOf("|");
      if (cut === -1) return null;
      const label = part.slice(0, cut).trim().slice(0, 60);
      const value = Number(part.slice(cut + 1).trim().replace(/,/g, ""));
      return label && Number.isFinite(value) && value >= 0 ? { label, value } : null;
    })
    .filter(Boolean)
    .slice(0, MAX_ITEMS);
}

const clamp = (number, min, max) => Math.min(max, Math.max(min, number));
const show = (value) => (Number.isInteger(value) ? String(value) : String(Math.round(value * 1000) / 1000));

export function chartToHtml({ kind, title, note, items }) {
  const rows = parseItems(items);
  const heading = title ? `<p class="chart-title">${escapeHtml(title)}</p>` : "";
  const footer = note ? `<p class="chart-note">${escapeHtml(note)}</p>` : "";
  if (rows.length === 0) return `<div class="chart">${heading}<p class="chart-note">No chart data.</p></div>`;

  if (kind === "ring") {
    const { label, value } = rows[0];
    const percent = clamp(value, 0, 100);
    return `<div class="chart">${heading}<div class="chart-ring" style="--p:${percent}"><span>${show(percent)}%</span></div><p class="chart-ring-label">${escapeHtml(label)}</p>${footer}</div>`;
  }

  const biggest = Math.max(...rows.map((row) => row.value)) || 1;
  const bars = rows
    .map((row) => {
      const percent = kind === "progress" ? clamp(row.value, 0, 100) : (row.value / biggest) * 100;
      const text = kind === "progress" ? `${show(row.value)}%` : show(row.value);
      return `<div class="chart-row"><div class="chart-label"><span>${escapeHtml(row.label)}</span><span>${escapeHtml(text)}</span></div><div class="chart-track"><div class="chart-fill" style="width:${percent.toFixed(1)}%"></div></div></div>`;
    })
    .join("");
  return `<div class="chart">${heading}${bars}${footer}</div>`;
}

// Public pages: replace each saved chart marker with the drawn chart.
export function renderCharts(html) {
  return String(html || "").replace(/<div\b[^>]*\bdata-chart="[^"]*"[^>]*>\s*<\/div>/g, (tag) => {
    const get = (name) => decode((tag.match(new RegExp(`data-${name}="([^"]*)"`)) || [])[1] || "");
    return chartToHtml({ kind: get("chart"), title: get("title"), note: get("note"), items: get("items") });
  });
}
