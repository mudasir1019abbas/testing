"use client";

import { useState } from "react";
import { Field, FormMessage, inputClass, primaryButton, secondaryButton, useSave, DeleteButton } from "@/components/panel/FormBits";

const empty = { name: "", city: "", address: "", phone: "", email: "" };

// Lists the branch offices and lets the admin add, edit and delete them.
export default function BranchManager({ branches }) {
  const [editing, setEditing] = useState(null); // null = form closed, 0 = adding, id = editing
  const [values, setValues] = useState(empty);
  const { save, saving, error, errors } = useSave();

  const open = (branch) => {
    setEditing(branch ? branch.id : 0);
    setValues(branch ? { name: branch.name, city: branch.city, address: branch.address, phone: branch.phone || "", email: branch.email || "" } : empty);
  };
  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    const ok = await save(editing ? `/admin/branches/${editing}` : "/admin/branches", editing ? "PUT" : "POST", values);
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {branches.map((branch) => (
          <div key={branch.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-maroon-700">{branch.name} · {branch.city}</p>
            <p className="mt-2 text-sm text-slate-700">{branch.address}</p>
            <p className="mt-1 text-sm text-slate-500">{[branch.phone, branch.email].filter(Boolean).join(" · ")}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => open(branch)} className={secondaryButton}>Edit</button>
              <DeleteButton url={`/admin/branches/${branch.id}`} label="Delete" confirmText="Delete this branch? Customers assigned to it will become unassigned." />
            </div>
          </div>
        ))}
      </div>

      {editing === null ? (
        <button type="button" onClick={() => open(null)} className={primaryButton}>+ Add branch</button>
      ) : (
        <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-navy-800">{editing ? "Edit branch" : "New branch"}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Branch name" error={errors.name}><input value={values.name} onChange={set("name")} className={inputClass} placeholder="Head Office" required /></Field>
            <Field label="City" error={errors.city}><input value={values.city} onChange={set("city")} className={inputClass} required /></Field>
          </div>
          <Field label="Address" error={errors.address}><input value={values.address} onChange={set("address")} className={inputClass} required /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone"><input value={values.phone} onChange={set("phone")} className={inputClass} /></Field>
            <Field label="Email" error={errors.email}><input type="email" value={values.email} onChange={set("email")} className={inputClass} /></Field>
          </div>
          <FormMessage error={error} />
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : "Save branch"}</button>
            <button type="button" onClick={() => setEditing(null)} className={secondaryButton}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
