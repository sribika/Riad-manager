"use client";

import { useState } from "react";
import { backendUrl, Chambre } from "@/lib/api";

type ChambresManagerProps = {
  riad_id: number;
  chambres: Chambre[];
  onUpdate?: () => void;
};

const emptyForm = {
  numero: "",
  type: "",
  capacite: "",
  prix_nuit: "",
};

export function ChambresManager({ riad_id, chambres: initialChambres, onUpdate }: ChambresManagerProps) {
  const [chambres, setChambres] = useState<Chambre[]>(initialChambres);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleAddChambre(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (!form.numero || !form.type || !form.capacite || !form.prix_nuit) {
      setStatus({ type: "error", message: "Please fill all fields." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${backendUrl}/api/chambres`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          riad_id,
          numero: Number(form.numero),
          type: form.type,
          capacite: Number(form.capacite),
          prix_nuit: Number(form.prix_nuit),
        }),
      });

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || "Failed to add room.");
      }

      setChambres((prev) => [...prev, body]);
      setForm(emptyForm);
      setStatus({ type: "success", message: "Room added!" });
      if (onUpdate) onUpdate();
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Failed to add room." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteChambre(chambre_id: number) {
    if (!confirm("Delete this room?")) return;

    try {
      const res = await fetch(`${backendUrl}/api/chambres/${chambre_id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete room.");
      setChambres((prev) => prev.filter((c) => c.id !== chambre_id));
      if (onUpdate) onUpdate();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete room.");
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Rooms</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Manage rooms for this riad.</p>
      </div>

      {chambres.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900/50">
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">Room #</th>
                <th className="px-4 py-2 text-left font-semibold">Type</th>
                <th className="px-4 py-2 text-left font-semibold">Capacity</th>
                <th className="px-4 py-2 text-left font-semibold">Price/Night</th>
                <th className="px-4 py-2 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
              {chambres.map((chambre) => (
                <tr key={chambre.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-2">{chambre.numero}</td>
                  <td className="px-4 py-2">{chambre.type}</td>
                  <td className="px-4 py-2">{chambre.capacite} guests</td>
                  <td className="px-4 py-2">{chambre.prix_nuit} MAD</td>
                  <td className="px-4 py-2 text-right">
                    <button
                      onClick={() => handleDeleteChambre(chambre.id)}
                      className="rounded-lg bg-rose-100 px-2 py-1 text-xs font-medium text-rose-900 hover:bg-rose-200 dark:bg-rose-900/20 dark:text-rose-200 dark:hover:bg-rose-900/30"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <form className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900/50" onSubmit={handleAddChambre}>
        <h4 className="font-semibold text-zinc-900 dark:text-zinc-50">Add Room</h4>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            Room Number *
            <input
              type="number"
              value={form.numero}
              onChange={(e) => setForm({ ...form, numero: e.target.value })}
              className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1 text-sm text-zinc-900 outline-none focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            Type (e.g., Double, Suite) *
            <input
              type="text"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1 text-sm text-zinc-900 outline-none focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            Capacity *
            <input
              type="number"
              value={form.capacite}
              onChange={(e) => setForm({ ...form, capacite: e.target.value })}
              className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1 text-sm text-zinc-900 outline-none focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            Price/Night (MAD) *
            <input
              type="number"
              step="0.01"
              value={form.prix_nuit}
              onChange={(e) => setForm({ ...form, prix_nuit: e.target.value })}
              className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1 text-sm text-zinc-900 outline-none focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
        </div>
        {status && (
          <div className={`rounded-lg px-3 py-2 text-sm ${status.type === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
            {status.message}
          </div>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {submitting ? "Adding..." : "Add Room"}
        </button>
      </form>
    </div>
  );
}
