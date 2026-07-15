"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { Chambre } from "@/lib/api";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

type ReservationFormProps = {
  chambres: Chambre[];
  riadId: number;
};

const emptyState = {
  nom: "",
  prenom: "",
  email: "",
  telephone: "",
  date_debut: "",
  date_fin: "",
  chambre_id: "",
  montant_total: "",
};

export function ReservationForm({ chambres, riadId }: ReservationFormProps) {
  const [form, setForm] = useState(emptyState);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedRoom = useMemo(
    () => chambres.find((room) => String(room.id) === form.chambre_id),
    [chambres, form.chambre_id],
  );

  function updateField(field: keyof typeof emptyState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    if (!form.chambre_id || !form.date_debut || !form.date_fin || !form.nom || !form.prenom || !form.email) {
      setStatus({ type: "error", message: "Please fill all required fields." });
      return;
    }

    const checkIn = new Date(form.date_debut);
    const checkOut = new Date(form.date_fin);
    if (checkOut <= checkIn) {
      setStatus({ type: "error", message: "End date must be after start date." });
      return;
    }

    const selectedRoomPrice = selectedRoom ? Number(selectedRoom.prix_nuit) : 0;
    const nights = Math.max(1, Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)));
    const totalPrice = selectedRoomPrice * nights;

    setSubmitting(true);
    try {
      const clientResponse = await fetch(`${backendUrl}/api/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: form.nom,
          prenom: form.prenom,
          email: form.email,
          telephone: form.telephone || null,
        }),
      });

      const clientBody = await clientResponse.json();
      if (!clientResponse.ok) {
        throw new Error(clientBody.error || "Unable to create client.");
      }

      const response = await fetch(`${backendUrl}/api/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chambre_id: Number(form.chambre_id),
          client_id: clientBody.id,
          date_debut: form.date_debut,
          date_fin: form.date_fin,
          montant_total: totalPrice,
        }),
      });

      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error || "Unable to create reservation.");
      }

      setStatus({ type: "success", message: "Reservation created successfully!" });
      setForm({ ...emptyState, chambre_id: String(chambres[0]?.id ?? "") });
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Reservation failed." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-950">
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Book a room</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Select your dates, room and contact details to request a reservation.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            Room
            <select
              value={form.chambre_id}
              onChange={(event) => updateField("chambre_id", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            >
              <option value="">Choose a room</option>
              {chambres.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.numero} — {room.type} • {room.capacite} guests • {room.prix_nuit} MAD/night
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            Check-in
            <input
              type="date"
              value={form.date_debut}
              onChange={(event) => updateField("date_debut", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            Check-out
            <input
              type="date"
              value={form.date_fin}
              onChange={(event) => updateField("date_fin", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            Phone
            <input
              type="tel"
              value={form.telephone}
              onChange={(event) => updateField("telephone", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            First name
            <input
              type="text"
              value={form.prenom}
              onChange={(event) => updateField("prenom", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
          <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            Last name
            <input
              type="text"
              value={form.nom}
              onChange={(event) => updateField("nom", event.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </label>

        {status ? (
          <div className={`rounded-2xl px-4 py-3 text-sm ${status.type === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
            {status.message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {submitting ? "Requesting reservation..." : "Request reservation"}
        </button>
      </form>
    </section>
  );
}
