"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, FormMessage, ImageField, inputClass, primaryButton, secondaryButton, useSave, DeleteButton } from "@/components/panel/FormBits";

// Add / edit a product category. `category` is null when adding.
export default function CategoryForm({ category }) {
  const [values, setValues] = useState({
    title: category?.title || "",
    description: category?.description || "",
    overview: category?.overview || "",
    corridor: category?.corridor || "",
    buyerFit: (category?.buyerFit || []).join("\n"),
    image: category?.image || "",
    alt: category?.alt || "",
  });
  const { save, saving, error, errors } = useSave();

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    save(category ? `/admin/categories/${category.id}` : "/admin/categories", category ? "PUT" : "POST", values, "/admin/categories");
  };

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <Field label="Category name" error={errors.title}>
        <input value={values.title} onChange={set("title")} className={inputClass} placeholder="e.g. Industrial Machinery" required />
      </Field>
      <Field label="Short description" error={errors.description} hint="One line, shown on the category card.">
        <input value={values.description} onChange={set("description")} className={inputClass} maxLength={255} />
      </Field>
      <Field label="Overview" error={errors.overview} hint="Shown at the top of the category page.">
        <textarea value={values.overview} onChange={set("overview")} rows={4} className={inputClass} />
      </Field>
      <Field label="Sourcing corridor">
        <textarea value={values.corridor} onChange={set("corridor")} rows={3} className={inputClass} />
      </Field>
      <Field label="Good fit for buyers who..." hint="One point per line.">
        <textarea value={values.buyerFit} onChange={set("buyerFit")} rows={4} className={inputClass} />
      </Field>
      <ImageField type="menu" label="Category image" value={values.image} onChange={(image) => setValues({ ...values, image })} error={errors.image} />
      <Field label="Image description (alt text)">
        <input value={values.alt} onChange={set("alt")} className={inputClass} />
      </Field>

      <FormMessage error={error} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : category ? "Save changes" : "Add category"}</button>
          <Link href="/admin/categories" className={secondaryButton}>Cancel</Link>
        </div>
        {category && (
          <DeleteButton
            url={`/admin/categories/${category.id}`}
            redirectTo="/admin/categories"
            label="Delete category"
            confirmText="Delete this category and ALL products inside it? This cannot be undone."
          />
        )}
      </div>
    </form>
  );
}
