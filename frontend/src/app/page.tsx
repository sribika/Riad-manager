import Link from "next/link";
import { backendUrl, Riad } from "@/lib/api";
import SiteHeader from "@/components/SiteHeader";

async function getRiads(): Promise<Riad[]> {
  const res = await fetch(`${backendUrl}/api/riads`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to load riads");
  }
  return res.json();
}

export default async function Home() {
  const riads = await getRiads();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 pb-12">
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">Public vitrine</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Find your next riad in Morocco</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Browse beautiful riads, explore room availability, and request a reservation directly from the public site.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {riads.map((riad) => (
            <Link
              key={riad.id}
              href={`/riads/${riad.id}`}
              className="group block overflow-hidden rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-zinc-200 dark:bg-zinc-800">
                <div className="flex h-full items-center justify-center text-zinc-500 dark:text-zinc-400">Image placeholder</div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                  <span>{riad.ville}</span>
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {riad.prix_nuit} MAD
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-zinc-950 transition group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">{riad.nom}</h2>
                <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">{riad.description ?? "A beautiful Moroccan riad perfect for your stay."}</p>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
