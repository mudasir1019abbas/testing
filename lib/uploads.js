import { cacheLife } from "next/cache";
import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

// Every picture is stored in its own folder, inside the project:
//   public/upload/image/blog/     blog and news pictures
//   public/upload/image/banner/   home page banner
//   public/upload/image/product/  product pictures
//   public/upload/image/menu/     category pictures
// Pictures uploaded before these folders existed stay in public/uploads (still served).
export const UPLOAD_TYPES = ["blog", "banner", "product", "menu"];
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB
const PUBLIC_DIR = path.join(process.cwd(), "public");
const LEGACY_DIR = path.join(PUBLIC_DIR, "uploads");
const ALLOWED_FORMATS = ["jpeg", "png", "webp", "gif"];

const typeDir = (type) => path.join(PUBLIC_DIR, "upload", "image", type);

// Saves one uploaded picture. Returns { filename, url, ogUrl, size }.
//  - url:   the picture, max 1600px wide, as .webp
//  - url with -thumb.webp: 480x270 small picture used in blog and news lists
//  - ogUrl: 1200x630 .jpg under 300 KB for WhatsApp / Facebook / X previews
export async function saveImage(file, type = "blog") {
  if (!UPLOAD_TYPES.includes(type)) throw new Error("Unknown upload type.");
  if (!file || typeof file.arrayBuffer !== "function") throw new Error("Choose an image to upload.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("Image is too large. The limit is 8 MB.");

  const buffer = Buffer.from(await file.arrayBuffer());

  // Check the real file content instead of trusting the file name or type.
  let format;
  try {
    format = (await sharp(buffer).metadata()).format;
  } catch {
    throw new Error("That file is not a valid image.");
  }
  if (!ALLOWED_FORMATS.includes(format)) throw new Error("Use a JPG, PNG, WebP or GIF image.");

  const dir = typeDir(type);
  await fs.mkdir(dir, { recursive: true });
  const name = crypto.randomBytes(8).toString("hex");
  const webpPath = path.join(dir, `${name}.webp`);

  await sharp(buffer).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(webpPath);

  await sharp(buffer)
    .rotate()
    .resize(480, 270, { fit: "cover", position: "attention" })
    .webp({ quality: 78 })
    .toFile(path.join(dir, `${name}-thumb.webp`));

  // Lower the quality step by step until the preview image is small enough.
  const ogPath = path.join(dir, `${name}-og.jpg`);
  for (const quality of [82, 72, 62, 50]) {
    await sharp(buffer)
      .rotate()
      .resize(1200, 630, { fit: "cover", position: "attention" })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality, mozjpeg: true })
      .toFile(ogPath);
    if ((await fs.stat(ogPath)).size <= 280 * 1024) break;
  }

  const base = `/upload/image/${type}/${name}`;
  const stat = await fs.stat(webpPath);
  return {
    filename: String(file.name || `${name}.webp`).slice(0, 200),
    url: `${base}.webp`,
    ogUrl: `${base}-og.jpg`,
    size: stat.size,
  };
}

// Small picture for lists. Only the new folders have one (older uploads use the full picture).
export function thumbUrlFor(url) {
  return url && /^\/upload\/image\/[a-z]+\/[A-Za-z0-9]+\.webp$/.test(url) ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

// Turns a public URL like /upload/image/blog/abc.webp into a safe path on disk, or null.
export function resolveUploadPath(url) {
  if (typeof url !== "string") return null;
  const legacy = url.match(/^\/uploads\/([A-Za-z0-9._-]+)$/);
  if (legacy) return safeJoin(LEGACY_DIR, legacy[1]);
  const modern = url.match(/^\/upload\/image\/([a-z]+)\/([A-Za-z0-9._-]+)$/);
  if (modern && UPLOAD_TYPES.includes(modern[1])) return safeJoin(typeDir(modern[1]), modern[2]);
  return null;
}

function safeJoin(dir, file) {
  if (!/^[A-Za-z0-9._-]+$/.test(file) || file.startsWith(".")) return null;
  const full = path.join(dir, file);
  return full.startsWith(dir + path.sep) ? full : null;
}

// Removes an uploaded picture and its small / preview copies (missing files are ignored).
export async function removeImageFiles(url, ogUrl) {
  const thumb = url && url.replace(/\.webp$/, "-thumb.webp");
  for (const fileUrl of [url, ogUrl, thumb]) {
    const file = resolveUploadPath(fileUrl);
    if (file) await fs.rm(file, { force: true });
  }
}

// For a picture like /upload/image/blog/abc.webp, returns /upload/image/blog/abc-og.jpg when it exists.
export async function getShareImage(url) {
  "use cache"; // the file check is cached so pages and share tags can still be prerendered
  cacheLife("days");
  if (!url || !/\.webp$/.test(url) || !resolveUploadPath(url)) return url || null;
  const ogUrl = url.replace(/\.webp$/, "-og.jpg");
  try {
    await fs.access(resolveUploadPath(ogUrl));
    return ogUrl;
  } catch {
    return url;
  }
}
