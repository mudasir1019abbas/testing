"use client";

import { useState } from "react";
import Link from "next/link";
import { Field, FormMessage, inputClass, primaryButton, secondaryButton, useSave } from "@/components/panel/FormBits";

// Customer panel: send a quote / swatch / catalog request.
export default function NewInquiryForm({ branches, products, defaults }) {
  const [values, setValues] = useState({
    type: defaults.type || "quote",
    title: defaults.title || "",
    quantity: "",
    message: "",
    branchId: defaults.branchId || "",
  });
  const { save, saving, error, errors } = useSave();

  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    save("/account/inquiries", "POST", values, "/account/inquiries");
  };

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Request type">
          <select value={values.type} onChange={set("type")} className={inputClass}>
            <option value="quote">Quote request</option>
            <option value="swatch">Swatch request</option>
            <option value="catalog">Catalog request</option>
            <option value="general">General inquiry</option>
          </select>
        </Field>
        <Field label="Branch to reply" hint="Leave as it is to use your assigned branch.">
          <select value={values.branchId} onChange={set("branchId")} className={inputClass}>
            <option value="">Assigned / default branch</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>{branch.name} · {branch.city}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Product / request" error={errors.title}>
        <input list="product-list" value={values.title} onChange={set("title")} className={inputClass} placeholder="Choose a product or type your own request" required />
        <datalist id="product-list">
          {products.map((product) => (
            <option key={product} value={product} />
          ))}
        </datalist>
      </Field>

      <Field label="Quantity (optional)" hint="e.g. 500 pieces, 2 containers">
        <input value={values.quantity} onChange={set("quantity")} maxLength={60} className={inputClass} />
      </Field>

      <Field label="Details" error={errors.message}>
        <textarea value={values.message} onChange={set("message")} rows={5} className={inputClass} placeholder="Tell us what you need: sizes, colors, destination port, timeline..." required />
      </Field>

      <FormMessage error={error} />

      <div className="flex gap-3">
        <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Sending..." : "Send inquiry"}</button>
        <Link href="/account/inquiries" className={secondaryButton}>Cancel</Link>
      </div>
    </form>
  );
}
