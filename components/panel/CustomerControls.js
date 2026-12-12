"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { inputClass } from "@/components/panel/FormBits";

// Approve a customer and assign a branch. Saves as soon as a value changes.
export default function CustomerControls({ customer, branches }) {
  const router = useRouter();
  const [status, setStatus] = useState(customer.status);
  const [branchId, setBranchId] = useState(customer.branchId || "");
  const [message, setMessage] = useState("");

  const update = async (next) => {
    const values = { status, branchId, ...next };
    setStatus(values.status);
    setBranchId(values.branchId);
    try {
      await api(`/admin/customers/${customer.id}`, { method: "PATCH", body: values });
      setMessage("Saved");
      router.refresh();
    } catch (err) {
      setMessage(err.message);
    }
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        aria-label={`Status of ${customer.name}`}
        value={status}
        onChange={(event) => update({ status: event.target.value })}
        className={`${inputClass} !w-auto !py-1.5 ${status === "verified" ? "!border-emerald-300 !bg-emerald-50" : "!border-amber-300 !bg-amber-50"}`}
      >
        <option value="pending">Pending</option>
        <option value="verified">Verified</option>
      </select>
      <select
        aria-label={`Branch of ${customer.name}`}
        value={branchId}
        onChange={(event) => update({ branchId: event.target.value })}
        className={`${inputClass} !w-auto !py-1.5`}
      >
        <option value="">No branch</option>
        {branches.map((branch) => (
          <option key={branch.id} value={branch.id}>{branch.city}</option>
        ))}
      </select>
      {message && <span className="text-xs text-slate-500" role="status">{message}</span>}
    </div>
  );
}
