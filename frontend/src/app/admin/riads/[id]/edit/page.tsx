"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { backendUrl, Riad } from "@/lib/api";
import { RiadForm } from "@/components/RiadForm";
import { ChambresManager } from "@/components/ChambresManager";

export default function EditRiadPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [paramsResolved, setParamsResolved] = useState<{ id: string } | null>(null);
  const [riad, setRiad] = useState<Riad | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const resolved = await params;
      setParamsResolved(resolved);
    })();
  }, [params]);

  useEffect(() => {
    if (!paramsResolved?.id) return;

    const id = paramsResolved.id;

    async function fetchRiad() {
      setLoading(true);
      try {
        const res = await fetch(`${backendUrl}/api/riads/${id}`);
        if (!res.ok) throw new Error("Failed to fetch riad");
        const data = await res.json();
        setRiad(data);
      } catch (error) {
        console.error(error);
        router.push("/admin/riads");
      } finally {
        setLoading(false);
      }
    }

    fetchRiad();
  }, [paramsResolved, router]);

  if (loading || !riad) {
    return (
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Edit Riad</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Update riad details.</p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <RiadForm riad={riad} onSuccess={() => router.push("/admin/riads")} />
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <ChambresManager riad_id={riad.id} chambres={riad.chambres || []} onUpdate={() => {}} />
      </div>
    </div>
  );
}
