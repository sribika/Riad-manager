"use client";

import { useRouter } from "next/navigation";
import { RiadForm } from "@/components/RiadForm";

export default function NewRiadPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Create Riad</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Add a new riad to the system.</p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <RiadForm onSuccess={() => router.push("/admin/riads")} />
      </div>
    </div>
  );
}
