import { connectDB } from "@/lib/db";
import { fail, json, readJson, serverError } from "@/lib/http";
import { requireAdminApi } from "@/lib/adminApi";
import { refreshBanner } from "@/lib/refresh";
import { getBanner, saveBanner } from "@/models/Banner";

// A link must start with "/" (a page on this site) or "https://". This blocks javascript: links.
const safeLink = (value) => (value.startsWith("/") && !value.startsWith("//")) || value.startsWith("https://");

export async function GET() {
  const denied = await requireAdminApi();
  if (denied) return denied;
  try {
    await connectDB();
    return json({ banner: await getBanner() });
  } catch (err) {
    return serverError(err, "banner read");
  }
}

export async function PUT(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const body = await readJson(request);
  if (!body) return fail("Invalid request.", 400);

  const data = {
    message: String(body.message || "").trim(),
    linkLabel: String(body.linkLabel || "").trim(),
    linkUrl: String(body.linkUrl || "").trim(),
    imageUrl: String(body.imageUrl || "").trim(),
    isActive: body.isActive === true,
  };
  const errors = {};
  if (data.message.length > 160) errors.message = "Keep the message under 160 characters.";
  if (data.linkLabel.length > 40) errors.linkLabel = "Keep the button text under 40 characters.";
  if (data.linkUrl && !safeLink(data.linkUrl)) errors.linkUrl = "Start the link with / (a page on this site) or https://.";
  if (data.imageUrl && !data.imageUrl.startsWith("/upload/image/banner/")) errors.imageUrl = "Upload the banner image here.";
  if (data.isActive && !data.message) errors.message = "Add a message before showing the banner.";
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields.", 422, { errors });

  try {
    await connectDB();
    await saveBanner(data);
    refreshBanner();
    return json({ banner: await getBanner() });
  } catch (err) {
    return serverError(err, "banner save");
  }
}
