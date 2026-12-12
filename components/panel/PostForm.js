"use client";

import { useState } from "react";
import Link from "next/link";
import RichTextEditor from "@/components/panel/RichTextEditor";
import { Field, FormMessage, ImageField, inputClass, primaryButton, secondaryButton, useSave, DeleteButton } from "@/components/panel/FormBits";

// Add / edit a blog or news article with the Tiptap editor.
//   type: "blog" | "news"      post: null when adding
// Blogs can also have an Urdu version (second tab). News is English only.
export default function PostForm({ type, post }) {
  const isBlog = type === "blog";
  const listUrl = isBlog ? "/admin/blogs" : "/admin/news";
  const [language, setLanguage] = useState("en");
  const [values, setValues] = useState({
    titleEn: post?.titleEn || "",
    excerptEn: post?.excerptEn || "",
    contentEn: post?.contentEn || "",
    titleUr: post?.titleUr || "",
    excerptUr: post?.excerptUr || "",
    contentUr: post?.contentUr || "",
    tag: post?.tag || "",
    author: post?.author || "Team Ajrak Impex",
    coverImage: post?.coverImage || "",
    status: post?.status || "draft",
    slug: post?.slug || "",
  });
  const { save, saving, error, errors } = useSave();

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    const body = { ...values, type };
    save(post ? `/admin/posts/${post.id}` : "/admin/posts", post ? "PUT" : "POST", body, listUrl);
  };

  const tabClass = (active) =>
    `cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition ${active ? "bg-maroon-700 text-white" : "bg-slate-100 text-navy-800 hover:bg-maroon-50"}`;

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      {/* ---------- Article ---------- */}
      <div className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {isBlog && (
          <div className="flex gap-2" role="tablist" aria-label="Article language">
            <button type="button" role="tab" aria-selected={language === "en"} onClick={() => setLanguage("en")} className={tabClass(language === "en")}>English</button>
            <button type="button" role="tab" aria-selected={language === "ur"} onClick={() => setLanguage("ur")} className={tabClass(language === "ur")}>اردو (optional)</button>
          </div>
        )}

        {/* English (always mounted, hidden while the Urdu tab is open, so nothing is lost) */}
        <div className={language === "en" ? "space-y-5" : "hidden"}>
          <Field label="Title" error={errors.titleEn}>
            <input value={values.titleEn} onChange={set("titleEn")} className={inputClass} placeholder="Article title" required />
          </Field>
          <Field label="Short summary" error={errors.excerptEn} hint="Shown on cards and in Google / WhatsApp previews. Leave empty to use the first lines of the article.">
            <textarea value={values.excerptEn} onChange={set("excerptEn")} rows={2} maxLength={500} className={inputClass} />
          </Field>
          <div>
            <span className="mb-1 block text-sm font-semibold text-navy-800">Article</span>
            <RichTextEditor value={values.contentEn} onChange={(html) => setValues((v) => ({ ...v, contentEn: html }))} placeholder="Write your article here..." />
            {errors.contentEn && <p className="mt-1 text-xs text-red-600">{errors.contentEn}</p>}
          </div>
        </div>

        {isBlog && (
          <div className={language === "ur" ? "space-y-5" : "hidden"}>
            <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              Fill in the Urdu title and article to publish an Urdu version. If you leave it empty, only the English version is shown.
            </p>
            <Field label="عنوان (Title)" error={errors.titleUr}>
              <input value={values.titleUr} onChange={set("titleUr")} dir="rtl" className={inputClass} />
            </Field>
            <Field label="مختصر خلاصہ (Summary)">
              <textarea value={values.excerptUr} onChange={set("excerptUr")} dir="rtl" rows={2} maxLength={600} className={inputClass} />
            </Field>
            <div>
              <span className="mb-1 block text-sm font-semibold text-navy-800">مضمون (Article)</span>
              <RichTextEditor value={values.contentUr} onChange={(html) => setValues((v) => ({ ...v, contentUr: html }))} dir="rtl" placeholder="اپنا مضمون یہاں لکھیں..." />
            </div>
          </div>
        )}
      </div>

      {/* ---------- Settings ---------- */}
      <aside className="space-y-5 self-start rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
        <Field label="Status">
          <select value={values.status} onChange={set("status")} className={inputClass}>
            <option value="draft">Draft (hidden)</option>
            <option value="published">Ready (shown on website)</option>
          </select>
        </Field>
        <ImageField type="blog" label="Cover image" value={values.coverImage} onChange={(coverImage) => setValues({ ...values, coverImage })} error={errors.coverImage} />
        <p className="-mt-3 text-xs text-slate-500">This picture is also the thumbnail when the article is shared on WhatsApp, Facebook or X.</p>
        <Field label={isBlog ? "Category tag" : "Tag"} hint={isBlog ? "e.g. Culture, Trade" : "e.g. Events, Company"}>
          <input value={values.tag} onChange={set("tag")} maxLength={60} className={inputClass} />
        </Field>
        <Field label="Author">
          <input value={values.author} onChange={set("author")} maxLength={100} className={inputClass} />
        </Field>
        <Field label="Page address (slug)" hint="Leave empty to create it from the title.">
          <input value={values.slug} onChange={set("slug")} className={inputClass} placeholder="my-article" />
        </Field>

        <FormMessage error={error} />

        <div className="flex flex-col gap-3">
          <button type="submit" disabled={saving} className={primaryButton}>
            {saving ? "Saving..." : post ? "Save changes" : values.status === "published" ? "Mark as ready" : "Save draft"}
          </button>
          <Link href={listUrl} className={secondaryButton}>Cancel</Link>
          {post && <DeleteButton url={`/admin/posts/${post.id}`} redirectTo={listUrl} label="Delete article" />}
        </div>
      </aside>
    </form>
  );
}
