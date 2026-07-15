import Link from "next/link";
import { notFound } from "next/navigation";
import { backendUrl, Riad } from "@/lib/api";
import { ReservationForm } from "@/components/ReservationForm";
import SiteHeader from "@/components/SiteHeader";

async function getRiad(id: string): Promise<Riad | null> {
  const res = await fetch(`${backendUrl}/api/riads/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function RiadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const riad = await getRiad(id);
  if (!riad) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-12">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">{riad.ville}</p>
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{riad.nom}</h1>
              <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">{riad.description ?? "A beautiful riad available for bookings."}</p>
              <div className="flex flex-wrap gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">Address: {riad.adresse}</span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">From {riad.prix_nuit} MAD / night</span>
              </div>
              <Link href="/" className="inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
                Back to all riads
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl bg-zinc-200 dark:bg-zinc-800">
              <div className="flex h-full min-h-[300px] items-center justify-center text-center text-zinc-500 dark:text-zinc-400">
                Image placeholder
              </div>
            </div>
          </div>
        </div>

        <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">Rooms</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Choose a room and check availability for your stay.</p>
            </div>
            <div className="space-y-4">
              {riad.chambres?.length ? (
                riad.chambres.map((room) => (
                  <article key={room.id} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-700 dark:bg-zinc-950">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Room {room.numero} • {room.type}</p>
                        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Capacity: {room.capacite} guests</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${room.disponible ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200" : "bg-rose-100 text-rose-800 dark:bg-rose-900/20 dark:text-rose-200"}`}>
                        {room.disponible ? "Available" : "Unavailable"}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                      <p>Price: {room.prix_nuit} MAD / night</p>
                    </div>
                  </article>
                ))
              ) : (
                <p className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                  No rooms are currently listed for this riad.
                </p>
              )}
            </div>
          </div>

          <ReservationForm chambres={riad.chambres ?? []} riadId={riad.id} />
        </section>
      </main>
    </div>
  );
}
