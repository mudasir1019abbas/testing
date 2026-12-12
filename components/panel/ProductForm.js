"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, FormMessage, ImageField, inputClass, primaryButton, secondaryButton, useSave, DeleteButton } from "@/components/panel/FormBits";

// Add / edit a product. `product` is null when adding.
export default function ProductForm({ product, categories }) {
  const [values, setValues] = useState({
    title: product?.title || "",
    categoryId: product?.categoryId || categories[0]?.id || "",
    description: product?.description || "",
    image: product?.image || "",
    alt: product?.alt || "",
    status: product?.status || "published",
  });
  const { save, saving, error, errors } = useSave();

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    save(product ? `/admin/products/${product.id}` : "/admin/products", product ? "PUT" : "POST", values, "/admin/products");
  };

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Product name" error={errors.title}>
          <input value={values.title} onChange={set("title")} className={inputClass} placeholder="e.g. CNC Industrial Lathe" required />
        </Field>
        <Field label="Category" error={errors.categoryId}>
          <select value={values.categoryId} onChange={set("categoryId")} className={inputClass} required>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.title}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Description (optional)" error={errors.description} hint="Shown on the product page.">
        <textarea value={values.description} onChange={set("description")} rows={4} className={inputClass} />
      </Field>

      <ImageField type="product" label="Product image" value={values.image} onChange={(image) => setValues({ ...values, image })} error={errors.image} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Image description (alt text)" hint="Describes the picture for search engines and screen readers.">
          <input value={values.alt} onChange={set("alt")} className={inputClass} />
        </Field>
        <Field label="Status">
          <select value={values.status} onChange={set("status")} className={inputClass}>
            <option value="published">Published (visible on the website)</option>
            <option value="draft">Draft (hidden)</option>
          </select>
        </Field>
      </div>

      <FormMessage error={error} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : product ? "Save changes" : "Add product"}</button>
          <Link href="/admin/products" className={secondaryButton}>Cancel</Link>
        </div>
        {product && <DeleteButton url={`/admin/products/${product.id}`} redirectTo="/admin/products" label="Delete product" />}
      </div>
    </form>
  );
}
