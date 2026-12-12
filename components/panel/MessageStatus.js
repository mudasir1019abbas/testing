"use client";

import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { inputClass } from "@/components/panel/FormBits";

// Status dropdown for a message from the website contact form.
export default function MessageStatus({ id, status }) {
  const router = useRouter();

  const change = async (event) => {
    try {
      await api(`/admin/messages/${id}`, { method: "PATCH", body: { status: event.target.value } });
      router.refresh();
    } catch (err) {
      window.alert(err.message);
    }
  };

  return (
    <select aria-label="Message status" value={status} onChange={change} className={`${inputClass} !w-auto !py-1.5`}>
      <option value="new">New</option>
      <option value="read">Read</option>
      <option value="replied">Replied</option>
    </select>
  );
}
