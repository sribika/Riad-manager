"use client";

import { useState, FormEvent } from "react";
import { backendUrl, Riad } from "@/lib/api";

type RiadFormProps = {
  riad?: Riad;
  onSuccess?: () => void;
};

const emptyState = {
  nom: "",
  description: "",
  ville: "",
  adresse: "",
  prix_nuit: "",
  image_url: "",
};

export function RiadForm({ riad, onSuccess }: RiadFormProps) {
  const [form, setForm] = useState(riad ? { ...riad, prix_nuit: String(riad.prix_nuit) } : emptyState);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    if (!form.nom || !form.ville || !form.adresse || !form.prix_nuit) {
      setStatus({ type: "error", message: "Please fill all required fields." });
      return;
    }

    setSubmitting(true);
    try {
      const method = riad ? "PUT" : "POST";
      const url = riad ? `${backendUrl}/api/riads/${riad.id}` : `${backendUrl}/api/riads`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: form.nom,
          description: form.description || null,
          ville: form.ville,
          adresse: form.adresse,
          prix_nuit: Number(form.prix_nuit),
          image_url: form.image_url || null,
        }),
      });

      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error || "Failed to save riad.");
      }

      setStatus({ type: "success", message: riad ? "Riad updated!" : "Riad created!" });
      if (!riad) {
        setForm(emptyState);
      }
      if (onSuccess) {
        setTimeout(onSuccess, 1000);
      }
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Failed to save riad." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          Name *
          <input
            type="text"
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </label>
        <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          City *
          <input
            type="text"
            value={form.ville}
            onChange={(e) => setForm({ ...form, ville: e.target.value })}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </label>
      </div>

      <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
        Description
        <textarea
          value={form.description || ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={4}
          className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
      </label>

      <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
        Address *
        <input
          type="text"
          value={form.adresse}
          onChange={(e) => setForm({ ...form, adresse: e.target.value })}
          className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          Price/Night (MAD) *
          <input
            type="number"
            step="0.01"
            value={form.prix_nuit}
            onChange={(e) => setForm({ ...form, prix_nuit: e.target.value })}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </label>
        <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          Image URL
          <input
            type="text"
            value={form.image_url || ""}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </label>
      </div>

      {status && (
        <div className={`rounded-2xl px-4 py-3 text-sm ${status.type === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
          {status.message}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
      >
        {submitting ? "Saving..." : riad ? "Update Riad" : "Create Riad"}
      </button>
    </form>
  );
}
