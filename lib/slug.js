// Turns "My First Post!" into "my-first-post".
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

// Safe whole numbers for LIMIT / OFFSET (they are written into the SQL text).
export const int = (value, fallback = 0) => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 0 ? n : fallback;
};

// MySQL dates -> text, so they can be passed to client components and cached.
export const toIso = (value) => (value ? new Date(value).toISOString() : null);
