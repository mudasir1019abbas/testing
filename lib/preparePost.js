import "server-only";
import { validatePost } from "@/lib/adminValidators";
import { cleanHtml, htmlToText } from "@/lib/sanitize";

// Turns the editor HTML into safe HTML and fills in the summary when it was left empty.
export function preparePost(body, type) {
  const { errors, data } = validatePost(body, type);
  data.contentEn = cleanHtml(body.contentEn);
  data.contentUr = cleanHtml(body.contentUr);
  if (!htmlToText(data.contentEn) && !data.contentEn.includes("<img")) errors.contentEn = "Write the article text.";
  if (!data.excerptEn) data.excerptEn = htmlToText(data.contentEn).slice(0, 200);
  if (!data.excerptUr && data.contentUr) data.excerptUr = htmlToText(data.contentUr).slice(0, 200);
  return { errors, data };
}
