"use client";

import { useState } from "react";
import { Field, FormMessage, inputClass, primaryButton, useSave } from "@/components/panel/FormBits";

// Admin answers a customer inquiry: choose a status and write a reply the customer will see.
export default function InquiryReplyForm({ inquiry }) {
  const [values, setValues] = useState({ status: inquiry.status, adminReply: inquiry.adminReply || "" });
  const { save, saving, error, errors, success } = useSave();

  const submit = (event) => {
    event.preventDefault();
    save(`/admin/inquiries/${inquiry.id}`, "PATCH", values);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Status" error={errors.status}>
        <select value={values.status} onChange={(event) => setValues({ ...values, status: event.target.value })} className={inputClass}>
          <option value="pending">Pending</option>
          <option value="sent">Sent (samples / catalog dispatched)</option>
          <option value="replied">Replied</option>
          <option value="closed">Closed</option>
        </select>
      </Field>
      <Field label="Reply to the customer" error={errors.adminReply} hint="The customer sees this in their panel.">
        <textarea value={values.adminReply} onChange={(event) => setValues({ ...values, adminReply: event.target.value })} rows={5} className={inputClass} />
      </Field>
      <FormMessage error={error} success={success} />
      <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : "Save reply"}</button>
    </form>
  );
}
