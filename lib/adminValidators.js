import "server-only";
import { slugify } from "@/lib/slug";
import { INQUIRY_STATUSES, INQUIRY_TYPES } from "@/models/Inquiry";

// Each function checks the form data and returns { errors, data }.
// `errors` is an object like { title: "Title is required." } (empty when everything is fine).

const text = (value) => (typeof value === "string" ? value.trim() : "");
const toId = (value) => (Number.isInteger(Number(value)) && Number(value) > 0 ? Number(value) : 0);

// Images must be uploaded files (/uploads/...), site images (/images/...) or https links.
const IMAGE_RE = /^(\/(uploads|images)\/[\w./-]+|https:\/\/[^\s"'<>]+)$/;
const checkImage = (value, errors) => {
  const image = text(value);
  if (image && (image.length > 500 || !IMAGE_RE.test(image))) errors.image = "Use an uploaded image or an https image link.";
  return image;
};

export function validateProduct(body) {
  const errors = {};
  const title = text(body.title);
  if (title.length < 2 || title.length > 160) errors.title = "Enter a product name (2-160 characters).";
  const categoryId = toId(body.categoryId);
  if (!categoryId) errors.categoryId = "Choose a category.";
  const description = text(body.description);
  if (description.length > 3000) errors.description = "Description is too long.";
  const image = checkImage(body.image, errors);
  const alt = text(body.alt).slice(0, 255) || title;
  const status = body.status === "draft" ? "draft" : "published";
  return { errors, data: { title, categoryId, description, image, alt, status, slug: slugify(text(body.slug) || title) } };
}

export function validateCategory(body) {
  const errors = {};
  const title = text(body.title);
  if (title.length < 2 || title.length > 120) errors.title = "Enter a category name (2-120 characters).";
  const description = text(body.description);
  if (description.length > 255) errors.description = "Keep the short description under 255 characters.";
  const overview = text(body.overview);
  const corridor = text(body.corridor);
  if (overview.length > 3000 || corridor.length > 3000) errors.overview = "Text is too long.";
  const buyerFit = text(body.buyerFit).split("\n").map((line) => line.trim()).filter(Boolean).slice(0, 12);
  const image = checkImage(body.image, errors);
  const alt = text(body.alt).slice(0, 255) || title;
  return { errors, data: { title, description, overview, corridor, buyerFit, image, alt, slug: slugify(text(body.slug) || title) } };
}

export function validatePost(body, type) {
  const errors = {};
  const titleEn = text(body.titleEn);
  if (titleEn.length < 3 || titleEn.length > 200) errors.titleEn = "Enter a title (3-200 characters).";
  const excerptEn = text(body.excerptEn);
  if (excerptEn.length > 500) errors.excerptEn = "Keep the summary under 500 characters.";
  const titleUr = text(body.titleUr);
  const excerptUr = text(body.excerptUr);
  if (titleUr.length > 300 || excerptUr.length > 600) errors.titleUr = "Urdu title or summary is too long.";
  const tag = text(body.tag).slice(0, 60);
  const author = text(body.author).slice(0, 100) || "Team Ajrak Impex";
  const coverImage = checkImage(body.coverImage, errors);
  if (errors.image) {
    errors.coverImage = errors.image;
    delete errors.image;
  }
  const status = body.status === "published" ? "published" : "draft";
  return {
    errors,
    data: {
      type, titleEn, excerptEn, titleUr, excerptUr, tag, author, coverImage, status,
      slug: slugify(text(body.slug) || titleEn),
    },
  };
}

export function validateBranch(body) {
  const errors = {};
  const name = text(body.name);
  const city = text(body.city);
  const address = text(body.address);
  const phone = text(body.phone);
  const email = text(body.email);
  if (!name) errors.name = "Enter a branch name.";
  if (!city) errors.city = "Enter the city.";
  if (!address) errors.address = "Enter the address.";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email.";
  if (name.length > 100 || city.length > 80 || address.length > 255 || phone.length > 40) errors.name = "One of the fields is too long.";
  return { errors, data: { name, city, address, phone, email } };
}

export function validateInquiryReply(body) {
  const errors = {};
  if (!INQUIRY_STATUSES.includes(body.status)) errors.status = "Choose a status.";
  const adminReply = text(body.adminReply);
  if (adminReply.length > 3000) errors.adminReply = "Reply is too long.";
  return { errors, data: { status: body.status, adminReply } };
}

export function validateNewInquiry(body) {
  const errors = {};
  const type = Object.keys(INQUIRY_TYPES).includes(body.type) ? body.type : "quote";
  const title = text(body.title);
  if (title.length < 3 || title.length > 200) errors.title = "Tell us the product or request (3-200 characters).";
  const message = text(body.message);
  if (message.length < 5) errors.message = "Please add a few details.";
  if (message.length > 3000) errors.message = "Message is too long.";
  const quantity = text(body.quantity).slice(0, 60);
  return { errors, data: { type, title, message, quantity, branchId: toId(body.branchId) } };
}

export { toId };
