"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { backendUrl, Riad } from "@/lib/api";

export default function AdminRiadsPage() {
  const [riads, setRiads] = useState<Riad[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState<Riad | null>(null);

  async function fetchRiads() {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/riads`);
      if (!res.ok) throw new Error("Failed to fetch riads");
      const data = await res.json();
      setRiads(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteRiad(id: number) {
    try {
      const res = await fetch(`${backendUrl}/api/riads/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete riad");
      setRiads((current) => current.filter((r) => r.id !== id));
      setDeleteModal(null);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchRiads();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Riads</h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Manage all riads in your system.</p>
        </div>
        <Link
          href="/admin/riads/new"
          className="inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Add Riad
        </Link>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
          Loading...
        </div>
      ) : riads.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">No riads found. Start by adding one.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-50">Name</th>
                <th className="px-6 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-50">City</th>
                <th className="px-6 py-3 text-left font-semibold text-zinc-900 dark:text-zinc-50">Price/Night</th>
                <th className="px-6 py-3 text-right font-semibold text-zinc-900 dark:text-zinc-50">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
              {riads.map((riad) => (
                <tr key={riad.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">{riad.nom}</p>
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{riad.ville}</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{riad.prix_nuit} MAD</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/riads/${riad.id}/edit`}
                        className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-medium text-blue-900 hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-200 dark:hover:bg-blue-900/30"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteModal(riad)}
                        className="rounded-lg bg-rose-100 px-3 py-1 text-xs font-medium text-rose-900 hover:bg-rose-200 dark:bg-rose-900/20 dark:text-rose-200 dark:hover:bg-rose-900/30"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {deleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Delete Riad?</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Are you sure you want to delete "{deleteModal.nom}"? This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteModal(null)}
                className="rounded-lg bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-300 dark:bg-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-600"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteRiad(deleteModal.id)}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
